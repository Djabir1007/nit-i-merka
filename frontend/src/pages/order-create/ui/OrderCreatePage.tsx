import { Link } from "react-router";

export const OrderCreatePage = () => (
  <>
    <h1>Новый заказ</h1>

    <section className="order-fields" aria-label="Данные заказа">
      <div className="text-field">
        <label htmlFor="order-client">Клиент</label>
        <input
          id="order-client"
          className="text-field__input"
          placeholder="Анна Орлова"
        />
      </div>

      <div className="text-field">
        <label htmlFor="order-garment">Изделие</label>
        <input
          id="order-garment"
          className="text-field__input"
          placeholder="Классические брюки"
        />
      </div>

      <div className="text-field">
        <label htmlFor="order-service">Услуга</label>
        <select id="order-service" className="text-field__input">
          <option>Укоротить брюки</option>
          <option>Замена молнии</option>
          <option>Подшить юбку</option>
          <option>Ушить рубашку</option>
        </select>
      </div>

      <div className="text-field">
        <label htmlFor="order-tailor">Мастер</label>
        <select id="order-tailor" className="text-field__input">
          <option>Мария Волкова</option>
        </select>
      </div>

      <div className="text-field">
        <label htmlFor="order-due-date">Выдать до</label>
        <input
          id="order-due-date"
          className="text-field__input"
          type="date"
          defaultValue="2026-11-28"
        />
      </div>

      <div className="text-field">
        <label htmlFor="order-price">Стоимость</label>
        <input
          id="order-price"
          className="text-field__input"
          inputMode="decimal"
          placeholder="850 ₽"
        />
      </div>
    </section>

    <div className="orders-toolbar">
      <button type="button" className="button orders-button" disabled>
        Оформить заказ
      </button>
      <Link className="order-cancel" to="/orders">
        Отмена
      </Link>
    </div>
  </>
);
