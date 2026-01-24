// import { useToast } from "@/hooks/use-toast";
// import { Toast, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from "@/components/ui/toast";
// import { CheckCircle } from "lucide-react";

// export function Toaster() {
//   const { toasts } = useToast();

//   return (
//     <ToastProvider>
//       {toasts.map(function ({ id, title, description, action, ...props }) {
//         return (
//           <Toast key={id} {...props}>
//             <div className="flex items-start gap-3">
//               <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
//               <div className="grid gap-1 flex-1">
//                 {title && <ToastTitle>{title}</ToastTitle>}
//                 {description && <ToastDescription>{description}</ToastDescription>}
//               </div>
//             </div>
//             {action}
//             <ToastClose />
//           </Toast>
//         );
//       })}
//       <ToastViewport />
//     </ToastProvider>
//   );
// }


import { useToast } from "@/hooks/use-toast";
import { Toast, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from "@/components/ui/toast";
import { CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, variant, ...props }) {
        const isSuccess = variant !== "destructive";
        return (
          <Toast 
            key={id} 
            {...props}
            className={cn(
              "flex items-center gap-3 p-4 rounded-xl shadow-lg border-none",
              isSuccess && "bg-[#d6fcd6] text-[#22c55e]"
            )}
          >
            {/* {isSuccess && (
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            )} */}
            <div className="flex-1">
              {/* {title && (
                <ToastTitle className={cn("text-base font-bold", isSuccess && "text-white")}>
                  {title}
                </ToastTitle>
              )} */}
              {description && (
                <ToastDescription className={cn("text-sm", isSuccess && "text-[#077c07]")}>
                  {description}
                </ToastDescription>
              )}
            </div>
            {action}
            <ToastClose className={cn(isSuccess && "text-[#22c55e] hover:text-white/80")} />
          </Toast>
        );
      })}
      <ToastViewport />
    </ToastProvider>
  );
}