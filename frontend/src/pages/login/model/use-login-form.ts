import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().trim().min(1, "Введите электронную почту")
    .pipe(z.email("Проверьте формат электронной почты")),
  password: z.string().min(1, "Введите пароль"),
});

export const useLoginForm = () =>
  useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
