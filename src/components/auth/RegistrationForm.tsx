// src/components/auth/RegistrationForm.tsx
"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import Link from "next/link";

const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(8, {
    message: "Password must be at least 8 characters.",
  }),
    confirmPassword: z.string(),
  role: z.enum(["contestant", "participant", "admin"], {
    required_error: "Please select a role.",
  }),
}).refine(data => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
});

const ADMIN_EMAIL = "ultimateekpo77@gmail.com";

export default function RegistrationForm() {
    const { toast } = useToast();
    const { register } = useAuth();
    const router = useRouter();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
            confirmPassword: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        let role = values.role;
        // Check if the email matches the designated admin email
        if (values.email.toLowerCase() === ADMIN_EMAIL && values.role !== 'admin') {
            toast({
                title: "Registration Error",
                description: `The email ${ADMIN_EMAIL} is reserved for admins. Please select the 'Admin' role.`,
                variant: "destructive",
            });
            return;
        }

        if (values.email.toLowerCase() !== ADMIN_EMAIL && values.role === 'admin') {
            toast({
                title: "Registration Error",
                description: `You are not authorized to register as an admin.`,
                variant: "destructive",
            });
            return;
        }

        const success = register(values);
        
        if (success) {
            toast({
                title: "Registration Successful!",
                description: `Welcome! You are now registered as a ${role}.`,
            });
            
            if (role === 'contestant') {
                router.push('/contestant');
            } else if (role === 'participant') {
                router.push('/participant');
            } else if (role === 'admin') {
                router.push('/admin');
            } else {
                router.push('/');
            }
        } else {
            toast({
                title: "Registration Failed",
                description: "An account with this email already exists.",
                variant: "destructive",
            });
        }
    }

  return (
    <section id="register" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
            <Card className="mx-auto max-w-lg">
                <CardHeader className="text-center">
                    <CardTitle className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                        Create an Account
                    </CardTitle>
                    <CardDescription>
                        Sign up to get the latest info and updates about our Contestants and Events.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email Address</FormLabel>
                                        <FormControl>
                                            <Input placeholder="you@example.com" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                            <Input type="password" placeholder="••••••••" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="confirmPassword"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Confirm Password</FormLabel>
                                        <FormControl>
                                            <Input type="password" placeholder="••••••••" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="role"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Select your role</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select your role" />
                                        </Trigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="contestant">Contestant</SelectItem>
                                            <SelectItem value="participant">Participant</SelectItem>
                                            <SelectItem value="admin">Admin</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" className="w-full">Create Account</Button>
                        </form>
                    </Form>
                    <p className="mt-4 text-center text-sm text-muted-foreground">
                        Already have an account?{" "}
                        <Link href="/login" className="font-semibold text-primary hover:underline">
                            Login
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    </section>
  );
}
