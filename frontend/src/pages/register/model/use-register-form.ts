import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().trim().min(1, "Введите имя и фамилию"),
  email: z.string().trim().min(1, "Введите электронную почту")
    .pipe(z.email("Проверьте формат электронной почты")),
  password: z.string().min(1, "Введите пароль"),
});

export const useRegisterForm = () =>
  useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "" },
  });
