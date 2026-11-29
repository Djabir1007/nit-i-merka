import styles from "./ServicesPage.module.css";

export const ServicesPage = () => (
  <>
    <h1>Услуги</h1>
    <div className={styles.toolbar}>
      <button type="button" className={styles.add} disabled>
        + Добавить услугу
      </button>
      <input
        type="search"
        className={styles.search}
        aria-label="Найти услугу"
        placeholder="Найти услугу"
      />
    </div>
    <div className={styles.tableScroll}>
      <table className={styles.table} aria-label="Справочник услуг">
        <thead>
          <tr>
            <th scope="col">Услуга</th>
            <th scope="col">Категория</th>
            <th scope="col">Цена</th>
            <th scope="col">Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Укоротить брюки</th>
            <td>Подгонка</td>
            <td>850 ₽</td>
            <td>
              <button type="button" disabled>Изменить</button>
              <span aria-hidden="true"> · </span>
              <button type="button" disabled>Удалить</button>
            </td>
          </tr>
          <tr>
            <th scope="row">Замена молнии</th>
            <td>Ремонт</td>
            <td>1 200 ₽</td>
            <td>
              <button type="button" disabled>Изменить</button>
              <span aria-hidden="true"> · </span>
              <button type="button" disabled>Удалить</button>
            </td>
          </tr>
          <tr>
            <th scope="row">Подшить юбку</th>
            <td>Подгонка</td>
            <td>700 ₽</td>
            <td>
              <button type="button" disabled>Изменить</button>
              <span aria-hidden="true"> · </span>
              <button type="button" disabled>Удалить</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </>
);
