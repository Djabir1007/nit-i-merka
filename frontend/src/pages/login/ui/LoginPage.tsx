import { Link } from "react-router";
import { useLoginForm } from "../model/use-login-form";
import styles from "./LoginPage.module.css";

export const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useLoginForm();

  return (
    <main className={styles.page}>
      <h1>Вход в ателье</h1>
      <form className={styles.form} noValidate onSubmit={handleSubmit(() => {})}>
        <div className={styles.field}>
          <label htmlFor="login-email">Электронная почта</label>
          <input
            {...register("email")}
            id="login-email"
            className={styles.input}
            type="email"
            autoComplete="username"
            placeholder="name@example.ru"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "login-email-error" : undefined}
          />
          {errors.email && (
            <p className={styles.error} id="login-email-error">
              {errors.email.message}
            </p>
          )}
        </div>
        <div className={styles.field}>
          <label htmlFor="login-password">Пароль</label>
          <input
            {...register("password")}
            id="login-password"
            className={styles.input}
            type="password"
            autoComplete="current-password"
            placeholder="••••••••••"
            required
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "login-password-error" : undefined}
          />
          {errors.password && (
            <p className={styles.error} id="login-password-error">
              {errors.password.message}
            </p>
          )}
        </div>
        <div className={styles.actions}>
          <button type="submit" className={styles.button}>Войти</button>
          <Link className={styles.link} to="/register">Создать аккаунт</Link>
        </div>
        {isSubmitSuccessful && <p role="status">Вход пока недоступен.</p>}
      </form>
    </main>
  );
};
