// src/components/landing/RegistrationForm.tsx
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

const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 characters.",
  }),
  role: z.enum(["contestant", "participant"], {
    required_error: "Please select a role.",
  }),
});

// This is the designated admin email. In a real application, this would be managed securely in a backend.
const ADMIN_EMAIL = "admin@example.com";

export default function RegistrationForm() {
    const { toast } = useToast();
    const { login } = useAuth();
    const router = useRouter();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            phone: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        let role = values.role;
        // Check if the email matches the designated admin email
        if (values.email.toLowerCase() === ADMIN_EMAIL) {
            role = 'admin';
        }

        const userData = { email: values.email, role };

        if (role === 'participant') {
            login({ ...userData, votes: 5 });
        } else {
            login(userData as any);
        }

        toast({
            title: "Login Successful!",
            description: `Welcome! You are now logged in as a ${role}.`,
        });
        form.reset();
        
        if (role === 'contestant') {
            router.push('/contestant');
        } else if (role === 'participant') {
            router.push('/participant');
        } else if (role === 'admin') {
            router.push('/admin');
        } else {
            router.push('/');
        }
    }

  return (
    <section id="register" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
            <h2 className="font-headline text-3xl font-bold tracking-tighter text-center sm:text-4xl md:text-5xl">
                Stay Updated
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed text-center mt-4">
                Sign up to get latest info and update about our Contestants and Event.
            </p>
            <div className="mx-auto max-w-lg mt-12">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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
                            name="phone"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Phone Number</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Your phone number" {...field} />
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
                                    <SelectItem value="contestant">Contestant</SelectItem>
                                    <SelectItem value="participant">Participant</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full">Sign Up / Login</Button>
                    </form>
                </Form>
            </div>
        </div>
    </section>
  );
}
