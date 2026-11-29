import styles from "./AboutPage.module.css";

export const AboutPage = () => (
  <>
    <h1>Об авторе</h1>
    <section className={styles.card} aria-labelledby="author-name">
      <h2 id="author-name">Пашаев Джабир Эльданиз оглы</h2>
      <p>Финансовый университет · группа [указать]</p>
      <p>Контакт для связи: [указать]</p>
      <p>Опыт работы с технологиями: [добавить описание]</p>
      <p>Период разработки: [дата начала] — [дата завершения]</p>
    </section>
  </>
);
