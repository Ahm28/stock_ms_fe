/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "@/components/ui/button";
import InputComp from "@/components/organism/Input/InputComp";
import PasswordInputComp from "@/components/organism/Input/InputPassword";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema } from "@/types/login/login.validation";
import { useMutation } from "@tanstack/react-query";
import { loginService } from "@/services/auth.service";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

const LoginForm = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const methods = useForm<LoginSchema>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: (data: LoginSchema) => loginService(data),
    onSuccess: (data) => {
      login(data.token, data.user);
      navigate("/");
    },
  });

  const onSubmit = (data: LoginSchema) => mutate(data);

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-4">

        {/* Error dari API */}
        {isError && (
          <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
            {(error as any)?.response?.data?.message || "Login gagal, coba lagi"}
          </div>
        )}

        <InputComp label="Email" name="email" placeholder="Enter your email" />

        <PasswordInputComp label="Password" name="password" />

        <div className="flex items-center justify-end">
          <a href="/auth/forgot-password" className="text-sm text-blue-950 hover:underline">
            Forgot Password?
          </a>
        </div>

        <Button type="submit" disabled={isPending} className="w-full">
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Logging in...
            </>
          ) : "Sign In"}
        </Button>

      </form>
    </FormProvider>
  );
};

export default LoginForm;