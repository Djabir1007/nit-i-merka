import { Link } from "react-router";
import styles from "./MyOrdersPage.module.css";

export const MyOrdersPage = () => (
  <>
    <h1>Мои заказы</h1>

    <div className={styles.toolbar}>
      <button type="button" className={styles.filter} disabled>
        В работе
      </button>
      <button type="button" className={styles.filter} disabled>
        Готовые
      </button>
      <button type="button" className={styles.filter} disabled>
        По сроку ↓
      </button>
    </div>

    <div className={styles.tableScroll}>
      <table className={styles.table} aria-label="Мои заказы">
        <thead>
          <tr>
            <th scope="col">Заказ</th>
            <th scope="col">Клиент</th>
            <th scope="col">Услуга</th>
            <th scope="col">Срок</th>
            <th scope="col">Статус</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">
              <Link className={styles.tableLink} to="/master/orders/1048">
                № 1048
              </Link>
            </th>
            <td>Анна Орлова</td>
            <td>Укоротить брюки</td>
            <td>28 ноя</td>
            <td className={styles.inProgress}>В работе</td>
          </tr>
          <tr>
            <th scope="row">№ 1045</th>
            <td>Михаил Серов</td>
            <td>Ушить рубашку</td>
            <td>30 ноя</td>
            <td className={styles.inProgress}>В работе</td>
          </tr>
        </tbody>
      </table>
    </div>
  </>
);
