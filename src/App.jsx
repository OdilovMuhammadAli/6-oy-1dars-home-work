import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import akaImg from "./assets/aka-img.png";
import img2 from "./assets/logo-ansormed.svg";
import img3 from "./assets/footer-logo.svg";
import img4 from "./assets/hujuma.png";
import img5 from "./assets/massaj.png";
import img6 from "./assets/zuluk.png";
import img7 from "./assets/asal.png";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {" "}
      <section>
        <nav>
          <img src={img2} alt="rasm" />

          <ul>
            <li>
              <a href="#">XIZMATLAR</a>
              <a href="#">DORILAR</a>
              <a href="#">ASAL</a>
              <a href="#">KONTAKTLAR</a>
              <a href="#">BLOG</a>
            </li>
            <button>Qabulga yozilish</button>
          </ul>
        </nav>

        <div className="wrapper">
          <div className="fn44">
            <div className="main">
              <h1>
                Tabiiy davolash usullari yordamida kasalliklardan xalos bo'ling.
              </h1>
              <p>
                Hijoma, manual terapiya, zuluk va turli tabiiy giyohlar eng ko'p
                uchraydigan kasalliklarni yengishda yordam beradi.
                Sog'ligingizni o'z ishining professionallariga ishonib
                topshiring.
              </p>
              <button type="submit">Qabulga yozilish</button>
            </div>
            <div className="img-aka">
              <img src={akaImg} alt="rasm" />
            </div>
          </div>
        </div>

        <h2>Xizmatlar</h2>

        <div className="moreInfo">
          <div className="card">
            <img src={img4} alt="rasm" />
            <div className="text">
              <h3>Hijoma</h3>
              <p>
                Imom Termiziy Abdulloh ibn Abbos raziyallohu anhumodan rivoyat
                qilgan <br /> hadisda rasululloh sallallohu alayhi va sallam
                dedilar: «Sizlar hijoma qiladigan <br /> kunlaringizning eng
                yaxshisi 17, 19 va 21-kunlardir» (bu kunlar hijrij-kamariy{" "}
                <br /> hisobdagi oylar kunlaridir).
              </p>
            </div>
          </div>

          <div className="card">
            <img src={img5} alt="rasm" />
            <div className="text">
              <h3>Manual terapiya</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
                ac metus placerat, <br /> pellentesque enim ac, rhoncus lectus.
                Maecenas et posuere lorem. Fusce sed <br /> massa sit amet elit
                viverra hendrerit.
              </p>
            </div>
          </div>

          <div className="card">
            <img src={img6} alt="rasm" />
            <div className="text">
              <h3>Zuluk bilan davolash</h3>
              <p>
                Girudoterapiya (lot. hirūdō — «zuluk» va qad. yun. θεραπεία —
                «davolash») — <br /> ma'lum kasalliklarni dorivor zuluklar
                (Hirudo medicinalis) yordamida davolash <br /> usuli.
                Fizioterapevtik muolaja, muqobil tibbiyotga oid sanaladi. Bunday
                zuluklar <br /> ushbu kichik sinf chuvchalchanglariga oid yagona
                tur hisoblanadi, qolganlari <br />
                shifobaxsh ta'sir ko'rsatmaydi.
              </p>
            </div>
          </div>

          <div className="card">
            <img src={img7} alt="rasm" />
            <div className="text">
              <h3>Tabiiy dori vositalari</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
                ac metus placerat, <br /> pellentesque enim ac, rhoncus lectus.
                Maecenas et posuere lorem. Fusce sed <br /> massa sit amet elit
                viverra hendrerit.
              </p>
            </div>
          </div>
        </div>
        <div className="center">
          <button className="red" type="submit">
            Qabulga yozilish
          </button>
        </div>

        <div className="bottom">
          <h2>Qabulga ro'yxatdan o'ting</h2>
          <div className="btn">
            <h3>Qo'ng'iroq qilish</h3>
            <h3>Telegramdan yozish</h3>
          </div>
        </div>

        <div className="footer">
          <img src={img3} alt="rasm" />
          <div className="hizmat">
            <p>Xizmatlar</p>
            <p>Dorilar</p>
            <p>Asal</p>
            <p>Kontaktlar</p>
            <p>Blog</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
