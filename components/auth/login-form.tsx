"use client";

import { cn } from "cn";
import { useRouter } from "next/navigation";
import { useActionState, useState, useEffect } from "react";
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
import { loginUser } from "@/action/auth";
import Link from "next/link";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const initialState = {
    message: null,
    error: {},
    success: false,
  };
  const [state, fromAction, isPending] = useActionState(
    loginUser,
    initialState,
  );

  const router = useRouter();

  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (state.success) {
      router.push("/dashboard");
    } else {
      console.log("Login state:", state);
    }
  }, [state, router]);

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="px-6 py-8">
        <CardHeader>
          <CardTitle className="text-2xl">Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={fromAction}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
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
                  <FieldLabel htmlFor="password">Password</FieldLabel>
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
                  placeholder="Enter your password"
                  value={formValues.password}
                  onChange={(event) =>
                    setFormValues({ ...formValues, password: event.target.value })
                  }
                  className={cn(state.errors?.password && "border-red-500")}
                />
                <FieldError className="text-red-500 text-xs ml-1">
                  {state.errors?.password?.[0]}
                </FieldError>
              </Field>
              <Field className="grid gap-2">
                <FieldError className="text-red-500 text-xs ml-1">
                  {state.errors?.general?.[0]}
                </FieldError>
                <Button size="lg" type="submit">
                  Login
                </Button>
                <Button size="lg" variant="outline" type="button" disabled>
                  Login with Google
                </Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account?{" "}
                  <Link href="/register">Register</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
