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
import { useState } from "react";
import PayRegistrationDialog from "./PayRegistrationDialog";

const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(8, {
    message: "Password must be at least 8 characters.",
  }),
    confirmPassword: z.string(),
  role: z.enum(["participant", "admin", "contestant"], {
    required_error: "Please select a role.",
  }),
}).refine(data => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
});

export default function RegistrationForm() {
    const { toast } = useToast();
    const { register } = useAuth();
    const router = useRouter();
    const [showPayment, setShowPayment] = useState(false);
    const [registrationDetails, setRegistrationDetails] = useState<z.infer<typeof formSchema> | null>(null);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
            confirmPassword: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        // First, check if user already exists
        let storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
        const existingUser = storedUsers.find((u: any) => u.email === values.email);

        if (existingUser) {
            toast({
                title: "Registration Failed",
                description: "An account with this email already exists.",
                variant: "destructive",
            });
            return;
        }

        setRegistrationDetails(values);

        if (values.role === 'contestant') {
            setShowPayment(true);
        } else {
            handleRegistration(values);
        }
    }

    const handlePaymentSuccess = () => {
        if (registrationDetails) {
            handleRegistration(registrationDetails);
        }
    }

    const handleRegistration = (values: z.infer<typeof formSchema>) => {
        const success = register(values);
        
        if (success) {
            toast({
                title: "Registration Successful!",
                description: `Welcome! You are now registered as a ${values.role}.`,
            });
            
            if (values.role === 'participant') {
                router.push('/participant');
            } else if (values.role === 'admin') {
                router.push('/admin');
            } else if (values.role === 'contestant') {
                router.push('/contestant');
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
        <>
            <section id="register" className="w-full py-12 md:py-24 lg:py-32">
                <div className="container mx-auto px-4 md:px-6">
                    <Card className="mx-auto max-w-lg">
                        <CardHeader className="text-center">
                            <CardTitle className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                                Create an Account
                            </CardTitle>
                            <CardDescription>
                                Sign up to vote and get the latest updates on your favorite contestants.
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
                                                </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="participant">Participant (Voter)</SelectItem>
                                                    <SelectItem value="contestant">Contestant</SelectItem>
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
            <PayRegistrationDialog 
                isOpen={showPayment} 
                onOpenChange={setShowPayment}
                onPaymentSuccess={handlePaymentSuccess}
            />
        </>
    );
}
