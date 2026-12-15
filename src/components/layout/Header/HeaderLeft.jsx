const HeaderLeft = () => {
  return (
    <div className="headerLeft">
      <div className="headerLeft-left">
        <a href="#"><img src="/header/ul.svg" alt="" />Задайте вопрос online</a>
        <div className="headerLeft-left-image">
          <img src="/header/WhatsApp.svg" alt="" />
          <img src="/header/Telegram.svg" alt="" />
          <img src="/header/vk.svg" alt="" />
        </div>
      </div>
      <div className="headerLeft-right">
        <h2>+7 (812) 325-50-55 <br /><span>Перезвоним Вам</span></h2>
      </div>
    </div>
  );
};

export default HeaderLeft;