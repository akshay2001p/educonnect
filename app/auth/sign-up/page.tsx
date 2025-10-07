import { SignUpForm } from "@/components/sign-up-form";
import { GraduationCap } from "lucide-react";
import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-blue-900 dark:to-indigo-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700">
            <GraduationCap className="h-8 w-8" />
            <span className="text-2xl font-bold">EduConnect</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-4">Join EduConnect</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">Start your college journey today</p>
        </div>
        <SignUpForm />
      </div>
    </div>
  );
}
