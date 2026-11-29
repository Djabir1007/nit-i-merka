import styles from "./OrderDetailsPage.module.css";

export const OrderDetailsPage = () => (
  <>
    <h1>Заказ № 1048</h1>

    <div className={styles.toolbar}>
      <span className={styles.status}>В работе</span>
      <span>Выдать до <time dateTime="2026-11-28">28 ноября</time></span>
    </div>

    <section className={styles.card} aria-labelledby="order-service-title">
      <h2 id="order-service-title">Укоротить брюки</h2>
      <p>Классические брюки · 850 ₽</p>
      <dl>
        <div>
          <dt>Клиент</dt>
          <dd>Анна Орлова</dd>
        </div>
        <div>
          <dt>Мастер</dt>
          <dd>Мария Волкова</dd>
        </div>
        <div>
          <dt>Примечание</dt>
          <dd>Сохранить фабричный подгиб.</dd>
        </div>
      </dl>
    </section>

    <div className={styles.toolbar}>
      <button type="button" className={styles.button} disabled>
        Отметить готовым
      </button>
    </div>
  </>
);
