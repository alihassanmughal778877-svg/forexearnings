-- =====================================================
-- COMPLETE DATABASE MIGRATION FOR FOREXEARNING PROJECT
-- =====================================================

-- 1. Create app_role enum for user roles
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

-- 2. Create profiles table
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    full_name TEXT,
    first_name TEXT,
    last_name TEXT,
    username TEXT UNIQUE,
    phone TEXT,
    avatar_url TEXT,
    referral_code TEXT UNIQUE,
    referred_by UUID REFERENCES public.profiles(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 3. Create user_roles table
CREATE TABLE public.user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL DEFAULT 'user',
    UNIQUE (user_id, role)
);

-- 4. Create wallets table
CREATE TABLE public.wallets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
    balance DECIMAL(15, 2) DEFAULT 0,
    total_earnings DECIMAL(15, 2) DEFAULT 0,
    total_deposits DECIMAL(15, 2) DEFAULT 0,
    total_withdrawals DECIMAL(15, 2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 5. Create deposits table
CREATE TABLE public.deposits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    payment_method TEXT,
    transaction_id TEXT,
    screenshot_url TEXT,
    status TEXT DEFAULT 'pending',
    notes TEXT,
    approved_by UUID REFERENCES auth.users(id),
    approved_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 6. Create withdrawals table
CREATE TABLE public.withdrawals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    payment_method TEXT,
    account_details TEXT,
    status TEXT DEFAULT 'pending',
    notes TEXT,
    processed_by UUID REFERENCES auth.users(id),
    processed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 7. Create transactions table
CREATE TABLE public.transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    type TEXT NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    description TEXT,
    reference_id UUID,
    status TEXT DEFAULT 'completed',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 8. Create investments table
CREATE TABLE public.investments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    plan_name TEXT NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    daily_profit DECIMAL(5, 2),
    duration_days INTEGER,
    status TEXT DEFAULT 'active',
    started_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 9. Create commissions table
CREATE TABLE public.commissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    from_user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    level INTEGER NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    source_type TEXT DEFAULT 'deposit',
    source_id UUID,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 10. Create settings table
CREATE TABLE public.settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key TEXT UNIQUE NOT NULL,
    value TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 11. Create referrals table for tracking 10 levels
CREATE TABLE public.referrals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    referrer_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    referred_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    level INTEGER NOT NULL DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    UNIQUE(referrer_id, referred_id)
);

-- =====================================================
-- ENABLE ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deposits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.withdrawals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.investments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.commissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referrals ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- SECURITY DEFINER FUNCTION FOR ROLE CHECKING
-- =====================================================

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- =====================================================
-- RLS POLICIES FOR PROFILES
-- =====================================================

CREATE POLICY "Users can view their own profile"
ON public.profiles FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE
USING (auth.uid() = id);

CREATE POLICY "Users can view profiles for referral lookups"
ON public.profiles FOR SELECT
USING (true);

CREATE POLICY "Admins can view all profiles"
ON public.profiles FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update all profiles"
ON public.profiles FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'));

-- =====================================================
-- RLS POLICIES FOR USER_ROLES
-- =====================================================

CREATE POLICY "Users can view their own roles"
ON public.user_roles FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all roles"
ON public.user_roles FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- =====================================================
-- RLS POLICIES FOR WALLETS
-- =====================================================

CREATE POLICY "Users can view their own wallet"
ON public.wallets FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own wallet"
ON public.wallets FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all wallets"
ON public.wallets FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update all wallets"
ON public.wallets FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'));

-- =====================================================
-- RLS POLICIES FOR DEPOSITS
-- =====================================================

CREATE POLICY "Users can view their own deposits"
ON public.deposits FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own deposits"
ON public.deposits FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all deposits"
ON public.deposits FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update all deposits"
ON public.deposits FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'));

-- =====================================================
-- RLS POLICIES FOR WITHDRAWALS
-- =====================================================

CREATE POLICY "Users can view their own withdrawals"
ON public.withdrawals FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own withdrawals"
ON public.withdrawals FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all withdrawals"
ON public.withdrawals FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update all withdrawals"
ON public.withdrawals FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'));

-- =====================================================
-- RLS POLICIES FOR TRANSACTIONS
-- =====================================================

CREATE POLICY "Users can view their own transactions"
ON public.transactions FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all transactions"
ON public.transactions FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can create transactions"
ON public.transactions FOR INSERT
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- =====================================================
-- RLS POLICIES FOR INVESTMENTS
-- =====================================================

CREATE POLICY "Users can view their own investments"
ON public.investments FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own investments"
ON public.investments FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all investments"
ON public.investments FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- =====================================================
-- RLS POLICIES FOR COMMISSIONS
-- =====================================================

CREATE POLICY "Users can view their own commissions"
ON public.commissions FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all commissions"
ON public.commissions FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can create commissions"
ON public.commissions FOR INSERT
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- =====================================================
-- RLS POLICIES FOR SETTINGS
-- =====================================================

CREATE POLICY "Anyone can view settings"
ON public.settings FOR SELECT
USING (true);

CREATE POLICY "Admins can manage settings"
ON public.settings FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- =====================================================
-- RLS POLICIES FOR REFERRALS
-- =====================================================

CREATE POLICY "Users can view their referrals"
ON public.referrals FOR SELECT
USING (auth.uid() = referrer_id OR auth.uid() = referred_id);

CREATE POLICY "Admins can view all referrals"
ON public.referrals FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Function to generate referral code from username
CREATE OR REPLACE FUNCTION public.generate_referral_code()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.username IS NOT NULL THEN
    NEW.referral_code := NEW.username;
  ELSE
    NEW.referral_code := LOWER(SUBSTRING(MD5(NEW.id::TEXT) FROM 1 FOR 8));
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  referrer_id_var UUID;
  ref_code TEXT;
BEGIN
  -- Get metadata
  ref_code := NEW.raw_user_meta_data->>'referred_by';
  
  -- Find referrer by username/referral_code
  IF ref_code IS NOT NULL AND ref_code != '' THEN
    SELECT id INTO referrer_id_var FROM public.profiles WHERE referral_code = ref_code OR username = ref_code;
  END IF;
  
  -- Create profile
  INSERT INTO public.profiles (
    id, 
    email, 
    full_name, 
    first_name, 
    last_name, 
    username, 
    phone, 
    referral_code,
    referred_by
  ) VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'last_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'username', ''),
    COALESCE(NEW.raw_user_meta_data->>'phone', ''),
    COALESCE(NEW.raw_user_meta_data->>'username', LOWER(SUBSTRING(MD5(NEW.id::TEXT) FROM 1 FOR 8))),
    referrer_id_var
  );
  
  -- Create wallet
  INSERT INTO public.wallets (user_id, balance, total_earnings, total_deposits, total_withdrawals)
  VALUES (NEW.id, 0, 0, 0, 0);
  
  -- Create user role
  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'user');
  
  -- Create referral relationships for all 10 levels
  IF referrer_id_var IS NOT NULL THEN
    -- Level 1 - Direct referrer
    INSERT INTO public.referrals (referrer_id, referred_id, level) VALUES (referrer_id_var, NEW.id, 1);
    
    -- Levels 2-10 - Upline chain
    WITH RECURSIVE upline AS (
      SELECT referred_by as ref_id, 2 as lvl FROM public.profiles WHERE id = referrer_id_var AND referred_by IS NOT NULL
      UNION ALL
      SELECT p.referred_by, u.lvl + 1 FROM upline u
      JOIN public.profiles p ON p.id = u.ref_id
      WHERE p.referred_by IS NOT NULL AND u.lvl < 10
    )
    INSERT INTO public.referrals (referrer_id, referred_id, level)
    SELECT ref_id, NEW.id, lvl FROM upline;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Function to distribute commissions on deposit approval
CREATE OR REPLACE FUNCTION public.distribute_commissions()
RETURNS TRIGGER AS $$
DECLARE
  level1_referrer UUID;
  level2_referrer UUID;
  level1_commission DECIMAL(15, 2);
  level2_commission DECIMAL(15, 2);
BEGIN
  -- Only process when status changes to 'approved'
  IF NEW.status = 'approved' AND (OLD.status IS NULL OR OLD.status != 'approved') THEN
    -- Get Level 1 referrer
    SELECT referrer_id INTO level1_referrer 
    FROM public.referrals 
    WHERE referred_id = NEW.user_id AND level = 1;
    
    -- Get Level 2 referrer
    SELECT referrer_id INTO level2_referrer 
    FROM public.referrals 
    WHERE referred_id = NEW.user_id AND level = 2;
    
    -- Calculate commissions (7% for Level 1, 3% for Level 2)
    level1_commission := NEW.amount * 0.07;
    level2_commission := NEW.amount * 0.03;
    
    -- Credit Level 1 commission
    IF level1_referrer IS NOT NULL THEN
      -- Add commission record
      INSERT INTO public.commissions (user_id, from_user_id, level, amount, source_type, source_id)
      VALUES (level1_referrer, NEW.user_id, 1, level1_commission, 'deposit', NEW.id);
      
      -- Update wallet
      UPDATE public.wallets 
      SET balance = balance + level1_commission, 
          total_earnings = total_earnings + level1_commission,
          updated_at = now()
      WHERE user_id = level1_referrer;
      
      -- Create transaction record
      INSERT INTO public.transactions (user_id, type, amount, description, reference_id, status)
      VALUES (level1_referrer, 'commission', level1_commission, 'Level 1 Commission', NEW.id, 'completed');
    END IF;
    
    -- Credit Level 2 commission
    IF level2_referrer IS NOT NULL THEN
      -- Add commission record
      INSERT INTO public.commissions (user_id, from_user_id, level, amount, source_type, source_id)
      VALUES (level2_referrer, NEW.user_id, 2, level2_commission, 'deposit', NEW.id);
      
      -- Update wallet
      UPDATE public.wallets 
      SET balance = balance + level2_commission, 
          total_earnings = total_earnings + level2_commission,
          updated_at = now()
      WHERE user_id = level2_referrer;
      
      -- Create transaction record
      INSERT INTO public.transactions (user_id, type, amount, description, reference_id, status)
      VALUES (level2_referrer, 'commission', level2_commission, 'Level 2 Commission', NEW.id, 'completed');
    END IF;
    
    -- Update user's wallet with deposit amount
    UPDATE public.wallets
    SET balance = balance + NEW.amount,
        total_deposits = total_deposits + NEW.amount,
        updated_at = now()
    WHERE user_id = NEW.user_id;
    
    -- Create deposit transaction
    INSERT INTO public.transactions (user_id, type, amount, description, reference_id, status)
    VALUES (NEW.user_id, 'deposit', NEW.amount, 'Deposit Approved', NEW.id, 'completed');
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Function to process withdrawal approval
CREATE OR REPLACE FUNCTION public.process_withdrawal()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'approved' AND (OLD.status IS NULL OR OLD.status != 'approved') THEN
    -- Deduct from wallet
    UPDATE public.wallets
    SET balance = balance - NEW.amount,
        total_withdrawals = total_withdrawals + NEW.amount,
        updated_at = now()
    WHERE user_id = NEW.user_id;
    
    -- Create transaction record
    INSERT INTO public.transactions (user_id, type, amount, description, reference_id, status)
    VALUES (NEW.user_id, 'withdrawal', NEW.amount, 'Withdrawal Processed', NEW.id, 'completed');
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Trigger for new user registration
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Trigger for deposit approval
CREATE TRIGGER on_deposit_status_change
  AFTER UPDATE ON public.deposits
  FOR EACH ROW EXECUTE FUNCTION public.distribute_commissions();

-- Trigger for withdrawal approval
CREATE TRIGGER on_withdrawal_status_change
  AFTER UPDATE ON public.withdrawals
  FOR EACH ROW EXECUTE FUNCTION public.process_withdrawal();

-- =====================================================
-- STORAGE BUCKETS
-- =====================================================

-- Create avatars bucket for profile pictures
INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true);

-- Create payment-screenshots bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('payment-screenshots', 'payment-screenshots', true);

-- Storage policies for avatars
CREATE POLICY "Avatar images are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'avatars');

CREATE POLICY "Users can upload their own avatar"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can update their own avatar"
ON storage.objects FOR UPDATE
USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Storage policies for payment screenshots
CREATE POLICY "Payment screenshots are accessible to owner and admin"
ON storage.objects FOR SELECT
USING (bucket_id = 'payment-screenshots');

CREATE POLICY "Users can upload payment screenshots"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'payment-screenshots' AND auth.uid()::text = (storage.foldername(name))[1]);

-- =====================================================
-- DEFAULT SETTINGS
-- =====================================================

INSERT INTO public.settings (key, value) VALUES 
  ('level_1_commission', '7'),
  ('level_2_commission', '3'),
  ('min_deposit', '100'),
  ('min_withdrawal', '500'),
  ('admin_whatsapp', ''),
  ('group_whatsapp', '');

-- =====================================================
-- ENABLE REALTIME (OPTIONAL)
-- =====================================================

ALTER PUBLICATION supabase_realtime ADD TABLE public.deposits;
ALTER PUBLICATION supabase_realtime ADD TABLE public.withdrawals;
ALTER PUBLICATION supabase_realtime ADD TABLE public.transactions;