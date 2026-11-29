import styles from "./UsersPage.module.css";

export const UsersPage = () => (
  <>
    <h1>Пользователи</h1>
    <input
      type="search"
      className={styles.search}
      aria-label="Поиск по имени"
      placeholder="Поиск по имени"
    />
    <div className={styles.tableScroll}>
      <table className={styles.table} aria-label="Пользователи ателье">
        <thead>
          <tr>
            <th scope="col">Сотрудник</th>
            <th scope="col">Роль</th>
            <th scope="col">Действие</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Мария Волкова</th>
            <td>Мастер</td>
            <td><button type="button" disabled>Изменить роль ▾</button></td>
          </tr>
          <tr>
            <th scope="row">Ольга Лукина</th>
            <td>Приёмщик</td>
            <td><button type="button" disabled>Изменить роль ▾</button></td>
          </tr>
          <tr>
            <th scope="row">Иван Миронов</th>
            <td>Администратор</td>
            <td>Текущая учётная запись</td>
          </tr>
        </tbody>
      </table>
    </div>
  </>
);
