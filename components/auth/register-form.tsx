"use client";
import { Loader2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "cn";
import { useActionState, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { registerUser } from "@/action/auth";
import Link from "next/link";

export function RegisterForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();
  const initialState = {
    message: null,
    errors: {},
    success: false,
  };
  const [state, fromAction, isPending] = useActionState(
    registerUser,
    initialState,
  );
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

   useEffect(() => {
    if (state.success) {
      router.push("/login");
    } else {
      console.log("Registration state:", state);
    }
  }, [state, router]);

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="px-6 py-8">
        <CardHeader>
          <CardTitle className="text-2xl">Create an account</CardTitle>
          <CardDescription>
            Enter your email below to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={fromAction}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">
                  Name<span className="text-red-500">*</span>
                </FieldLabel>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formValues.name}
                  onChange={(event) =>
                    setFormValues({ ...formValues, name: event.target.value })
                  }
                  className={cn(state.errors?.name && "border-red-500")}
                />
                <FieldError className="text-red-500 text-xs ml-1">
                  {state.errors?.name?.[0]}
                </FieldError>
              </Field>
              <Field>
                <FieldLabel htmlFor="email">
                  Email<span className="text-red-500">*</span>
                </FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formValues.email}
                  onChange={(event) =>
                    setFormValues({ ...formValues, email: event.target.value })
                  }
                  className={cn(state.errors?.email && "border-red-500")}
                />
                <FieldError className="text-red-500 text-xs ml-1">
                  {state.errors?.email?.[0]}
                </FieldError>
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">
                    Password
                    <span className="text-red-500">*</span>
                  </FieldLabel>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter a new password"
                  value={formValues.password}
                  onChange={(event) =>
                    setFormValues({
                      ...formValues,
                      password: event.target.value,
                    })
                  }
                  className={cn(state.errors?.password && "border-red-500")}
                />
                <FieldError className="text-red-500 text-xs ml-1">
                  {state.errors?.password?.[0]}
                </FieldError>
              </Field>

              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="confirm-password">
                    Confirm Password
                    <span className="text-red-500">*</span>
                  </FieldLabel>
                </div>
                <Input
                  id="confirm-password"
                  name="confirm-password"
                  type="password"
                  placeholder="Re-enter your password"
                  value={formValues.confirmPassword}
                  onChange={(event) =>
                    setFormValues({
                      ...formValues,
                      confirmPassword: event.target.value,
                    })
                  }
                  className={cn(
                    state.errors?.confirmPassword && "border-red-500",
                  )}
                />
                <FieldError className="text-red-500 text-xs ml-1">
                  {state.errors?.confirmPassword?.[0]}
                </FieldError>
              </Field>

              <Field>
                <FieldError className="text-red-500 text-xs ml-1">
                  {state.errors?.general?.[0]}
                </FieldError>
                <Button 
                className ="cursor-pointer" 
                size="lg" 
                type="submit" 
                disabled={isPending}>
                  <Loader2Icon className={cn("animate-spin", isPending? "block" : "hidden")} />
                  Register
                </Button>
                <Button size="lg" variant="outline" type="button" disabled>
                  Login with Google
                </Button>
                <FieldDescription className="text-center">
                  Already have an account? <Link href="/login">Sign in</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
