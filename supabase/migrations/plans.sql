-- Create investment plans table
CREATE TABLE public.plans (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    amount NUMERIC NOT NULL,
    daily_return_percentage NUMERIC NOT NULL DEFAULT 1.0,
    duration_days INTEGER NOT NULL DEFAULT 30,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.plans ENABLE ROW LEVEL SECURITY;

-- Anyone can view active plans
CREATE POLICY "Anyone can view active plans" 
ON public.plans 
FOR SELECT 
USING (is_active = true);

-- Admins can manage plans
CREATE POLICY "Admins can manage plans" 
ON public.plans 
FOR ALL 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create user investments table
CREATE TABLE public.investments (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL,
    plan_id UUID NOT NULL REFERENCES public.plans(id),
    amount NUMERIC NOT NULL,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'cancelled')),
    start_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on investments
ALTER TABLE public.investments ENABLE ROW LEVEL SECURITY;

-- Users can view own investments
CREATE POLICY "Users can view own investments" 
ON public.investments 
FOR SELECT 
USING (auth.uid() = user_id);

-- Users can create own investments
CREATE POLICY "Users can create own investments" 
ON public.investments 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Admins can view all investments
CREATE POLICY "Admins can view all investments" 
ON public.investments 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Admins can update investments
CREATE POLICY "Admins can update investments" 
ON public.investments 
FOR UPDATE 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Update profiles table to store referrer's referrer for multi-level
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS level2_referrer UUID;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS level3_referrer UUID;

-- Insert 12 investment plans
INSERT INTO public.plans (name, amount, daily_return_percentage, duration_days) VALUES
('Starter Bronze', 500, 1.0, 30),
('Starter Silver', 1000, 1.2, 30),
('Starter Gold', 2000, 1.5, 30),
('Basic Bronze', 5000, 1.8, 30),
('Basic Silver', 10000, 2.0, 30),
('Basic Gold', 15000, 2.2, 30),
('Premium Bronze', 25000, 2.5, 30),
('Premium Silver', 50000, 2.8, 30),
('Premium Gold', 75000, 3.0, 30),
('Elite Bronze', 100000, 3.2, 30),
('Elite Silver', 150000, 3.5, 30),
('Elite Gold', 200000, 4.0, 30);

-- Update handle_new_user to store multi-level referrers
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  ref_code TEXT;
  referrer_id UUID;
  level2_ref UUID;
  level3_ref UUID;
BEGIN
  -- Generate unique referral code
  LOOP
    ref_code := generate_referral_code();
    EXIT WHEN NOT EXISTS (SELECT 1 FROM profiles WHERE referral_code = ref_code);
  END LOOP;
  
  -- Check if user was referred
  IF NEW.raw_user_meta_data->>'referred_by' IS NOT NULL THEN
    SELECT id, referred_by INTO referrer_id, level2_ref 
    FROM profiles 
    WHERE referral_code = NEW.raw_user_meta_data->>'referred_by';
    
    -- Get level 3 referrer
    IF level2_ref IS NOT NULL THEN
      SELECT referred_by INTO level3_ref FROM profiles WHERE id = level2_ref;
    END IF;
  END IF;
  
  -- Create profile with multi-level referrers
  INSERT INTO public.profiles (id, email, full_name, referral_code, referred_by, level2_referrer, level3_referrer)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    ref_code,
    referrer_id,
    level2_ref,
    level3_ref
  );
  
  -- Create wallet
  INSERT INTO public.wallets (user_id) VALUES (NEW.id);
  
  -- Assign default user role
  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'user');
  
  RETURN NEW;
END;
$$;

-- Update deposit approval to handle multi-level commissions
CREATE OR REPLACE FUNCTION public.process_deposit_approval()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  referrer_id UUID;
  level2_ref UUID;
  level3_ref UUID;
  level1_pct DECIMAL := 7.0;
  level2_pct DECIMAL := 3.0;
  level3_pct DECIMAL := 1.0;
  earning_amount DECIMAL;
BEGIN
  -- Only process when status changes to approved
  IF NEW.status = 'approved' AND OLD.status = 'pending' THEN
    -- Add to user's wallet
    UPDATE wallets 
    SET balance = balance + NEW.amount,
        updated_at = now()
    WHERE user_id = NEW.user_id;
    
    -- Create transaction record
    INSERT INTO transactions (user_id, type, amount, description, reference_id)
    VALUES (NEW.user_id, 'deposit', NEW.amount, 'Deposit approved', NEW.id);
    
    -- Get referrer info
    SELECT referred_by, level2_referrer, level3_referrer 
    INTO referrer_id, level2_ref, level3_ref 
    FROM profiles WHERE id = NEW.user_id;
    
    -- Level 1 commission (7%)
    IF referrer_id IS NOT NULL THEN
      earning_amount := NEW.amount * (level1_pct / 100);
      
      UPDATE wallets 
      SET balance = balance + earning_amount,
          total_earnings = total_earnings + earning_amount,
          updated_at = now()
      WHERE user_id = referrer_id;
      
      INSERT INTO transactions (user_id, type, amount, description, reference_id)
      VALUES (referrer_id, 'referral_earning', earning_amount, 'Level 1 referral earning (7%)', NEW.id);
    END IF;
    
    -- Level 2 commission (3%)
    IF level2_ref IS NOT NULL THEN
      earning_amount := NEW.amount * (level2_pct / 100);
      
      UPDATE wallets 
      SET balance = balance + earning_amount,
          total_earnings = total_earnings + earning_amount,
          updated_at = now()
      WHERE user_id = level2_ref;
      
      INSERT INTO transactions (user_id, type, amount, description, reference_id)
      VALUES (level2_ref, 'referral_earning', earning_amount, 'Level 2 referral earning (3%)', NEW.id);
    END IF;
    
    -- Level 3 commission (1%)
    IF level3_ref IS NOT NULL THEN
      earning_amount := NEW.amount * (level3_pct / 100);
      
      UPDATE wallets 
      SET balance = balance + earning_amount,
          total_earnings = total_earnings + earning_amount,
          updated_at = now()
      WHERE user_id = level3_ref;
      
      INSERT INTO transactions (user_id, type, amount, description, reference_id)
      VALUES (level3_ref, 'referral_earning', earning_amount, 'Level 3 referral earning (1%)', NEW.id);
    END IF;
  END IF;
  
  RETURN NEW;
END;
$$;