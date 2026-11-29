import { Link } from "react-router";
import styles from "./OrderCreatePage.module.css";

export const OrderCreatePage = () => (
  <>
    <h1>Новый заказ</h1>

    <section className={styles.fields} aria-label="Данные заказа">
      <div className={styles.field}>
        <label htmlFor="order-client">Клиент</label>
        <input
          id="order-client"
          className={styles.input}
          placeholder="Анна Орлова"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="order-garment">Изделие</label>
        <input
          id="order-garment"
          className={styles.input}
          placeholder="Классические брюки"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="order-service">Услуга</label>
        <select id="order-service" className={styles.input}>
          <option>Укоротить брюки</option>
          <option>Замена молнии</option>
          <option>Подшить юбку</option>
          <option>Ушить рубашку</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="order-tailor">Мастер</label>
        <select id="order-tailor" className={styles.input}>
          <option>Мария Волкова</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="order-due-date">Выдать до</label>
        <input
          id="order-due-date"
          className={styles.input}
          type="date"
          defaultValue="2026-11-28"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="order-price">Стоимость</label>
        <input
          id="order-price"
          className={styles.input}
          inputMode="decimal"
          placeholder="850 ₽"
        />
      </div>
    </section>

    <div className={styles.toolbar}>
      <button type="button" className={styles.button} disabled>
        Оформить заказ
      </button>
      <Link className={styles.cancel} to="/orders">
        Отмена
      </Link>
    </div>
  </>
);
