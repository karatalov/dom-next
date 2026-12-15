import "./HomeSection.css";
const HomeSection = () => {
  return (
    <section id="home-section">
      <div className="container">
        <div className="home-section">
          <h1>
            ПРОДАЖА кровельных <br /> материалов 
            <span id="span"> с доставкой <br /> по Санкт-Петербургу <br /> и области </span> в день
            заказа
          </h1>

          <p>
            За 1 минуту пройдите тест и 
            <span id="span1"> рассчитайте <br /> стоимость кровли </span> под ваш объект <br /> с точностью
            97% и получите подарки
          </p>
          <button>РАССЧИТАТЬ СТОИМОСТЬ МАТЕРИАЛОВ</button>
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
