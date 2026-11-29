import styles from "./StatisticsPage.module.css";

export const StatisticsPage = () => (
  <>
    <h1>Статистика</h1>
    <button type="button" className={styles.period} disabled>
      Ноябрь 2026 ▾
    </button>

    <dl className={styles.metrics}>
      <div className={styles.metric}>
        <dt>Пользователей в системе</dt>
        <dd>3</dd>
      </div>
      <div className={styles.metric}>
        <dt>Средний срок выполнения</dt>
        <dd>2,4 дня</dd>
      </div>
    </dl>

    <table className={styles.table} aria-label="Заказы по статусам">
      <thead>
        <tr>
          <th scope="col">Статус заказа</th>
          <th scope="col">Количество</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row" className={styles.accepted}>Принят</th>
          <td>1</td>
        </tr>
        <tr>
          <th scope="row" className={styles.inProgress}>В работе</th>
          <td>2</td>
        </tr>
        <tr>
          <th scope="row" className={styles.ready}>Готов</th>
          <td>1</td>
        </tr>
      </tbody>
    </table>
  </>
);
