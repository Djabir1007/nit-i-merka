import { Link } from "react-router";
import { useRegisterForm } from "../model/use-register-form";

export const RegisterPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useRegisterForm();

  return (
    <main className="auth-page">
      <h1>Регистрация</h1>
      <form className="auth-form" noValidate onSubmit={handleSubmit(() => {})}>
        <div className="text-field">
          <label htmlFor="register-name">Имя и фамилия</label>
          <input
            {...register("name")}
            id="register-name"
            className="text-field__input"
            autoComplete="name"
            placeholder="Введите имя и фамилию"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "register-name-error" : undefined}
          />
          {errors.name && (
            <p className="text-field__error" id="register-name-error">
              {errors.name.message}
            </p>
          )}
        </div>
        <div className="text-field">
          <label htmlFor="register-email">Электронная почта</label>
          <input
            {...register("email")}
            id="register-email"
            className="text-field__input"
            type="email"
            autoComplete="username"
            placeholder="name@example.ru"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "register-email-error" : undefined}
          />
          {errors.email && (
            <p className="text-field__error" id="register-email-error">
              {errors.email.message}
            </p>
          )}
        </div>
        <div className="text-field">
          <label htmlFor="register-password">Пароль</label>
          <input
            {...register("password")}
            id="register-password"
            className="text-field__input"
            type="password"
            autoComplete="new-password"
            placeholder="Введите пароль"
            required
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "register-password-error" : undefined}
          />
          {errors.password && (
            <p className="text-field__error" id="register-password-error">
              {errors.password.message}
            </p>
          )}
        </div>
        <div className="auth-form__actions">
          <button type="submit" className="button">Зарегистрироваться</button>
          <Link className="auth-form__link" to="/login">Войти</Link>
        </div>
        {isSubmitSuccessful && <p role="status">Регистрация пока недоступна.</p>}
      </form>
    </main>
  );
};
