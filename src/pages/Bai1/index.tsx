import { useState } from "react";

type GameHistory = {
  Nguoichoi: string;
  May: string;
  Ketqua: string;
};

export default function App() {
  const choices = ["Kéo", "Búa", "Bao"];

  const [Nguoichoi, setNguoichoi] = useState<string>("");
  const [May, setMay] = useState<string>("");
  const [Ketqua, setKetqua] = useState<string>("");
  const [history, setHistory] = useState<GameHistory[]>([]);

  const getMay = (): string => {
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
  };

  const getResult = (Nguoichoi: string, May: string): string => {
    if (Nguoichoi === May) return "Hòa";

    if (
      (Nguoichoi === "Kéo" && May === "Bao") ||
      (Nguoichoi === "Búa" && May === "Kéo") ||
      (Nguoichoi === "Bao" && May === "Búa")
    ) {
      return "Thắng";
    }

    return "Thua";
  };

  const handleClick = (choice: string) => {
    const computer = getMay();
    const result = getResult(choice, computer);

    setNguoichoi(choice);
    setMay(computer);
    setKetqua(result);

    const newHistory: GameHistory = {
      Nguoichoi: choice,
      May: computer,
      Ketqua: result,
    };

    setHistory((prev) => [newHistory, ...prev]);
  };

  return (
    <div style={{ textAlign: "center",marginTop: "50px" }}>
      <h1>Trò chơi Oẳn Tù Tì</h1>

      <div>
        {choices.map((choice) => (
          <button
            key={choice}
            onClick={() => handleClick(choice)}
            style={{ margin: "10px", padding: "10px 20px", fontSize: "16px" }}
          >
            {choice}
          </button>
        ))}
      </div>

      {Nguoichoi && (
        <div style={{ marginTop: "20px" }}>
          <h3>Bạn chọn: {Nguoichoi}</h3>
          <h3>Máy chọn: {May}</h3>
          <h3>Kết quả: {Ketqua}</h3>
        </div>
      )}

      <div style={{ marginTop: "40px" }}>
        <h2>Lịch sử trò chơi</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {history.map((game, index) => (
            <li key={index}>
              Bạn: {game.Nguoichoi} | Máy: {game.May} | Kết quả: {game.Ketqua}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}