import { Link } from "react-router";

export const OrderListPage = () => (
  <>
    <h1>Журнал заказов</h1>

    <div className="orders-toolbar">
      <Link to="/orders/new" className="button orders-button">
        + Новый заказ
      </Link>
      <input
        className="text-field__input orders-toolbar__search"
        type="search"
        aria-label="Поиск по номеру или клиенту"
        placeholder="Поиск по номеру или клиенту"
      />
      <select className="orders-filter" aria-label="Статус заказа">
        <option>Все статусы</option>
        <option>Принят</option>
        <option>В работе</option>
        <option>Готов</option>
      </select>
      <button className="orders-filter" type="button" disabled>
        По сроку ↓
      </button>
    </div>

    <div className="orders-table-scroll">
      <table className="orders-table" aria-label="Журнал заказов">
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
            <th scope="row">№ 1048</th>
            <td>Анна Орлова</td>
            <td>Укоротить брюки</td>
            <td>28 ноя</td>
            <td className="orders-status--progress">В работе</td>
          </tr>
          <tr>
            <th scope="row">№ 1047</th>
            <td>Илья Ким</td>
            <td>Замена молнии</td>
            <td>29 ноя</td>
            <td className="orders-status--accepted">Принят</td>
          </tr>
          <tr>
            <th scope="row">№ 1046</th>
            <td>Ирина Левина</td>
            <td>Подшить юбку</td>
            <td>29 ноя</td>
            <td className="orders-status--ready">Готов</td>
          </tr>
          <tr>
            <th scope="row">№ 1045</th>
            <td>Михаил Серов</td>
            <td>Ушить рубашку</td>
            <td>30 ноя</td>
            <td className="orders-status--progress">В работе</td>
          </tr>
        </tbody>
      </table>
    </div>
  </>
);
