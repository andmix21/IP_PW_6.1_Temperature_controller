import React, { useState } from "react";
import "./styles.css";

// Границы срабатывания защиты от критических температур
const MIN_TEMP = -5;
const MAX_TEMP = 45;

// Возвращает цвет индикатора в зависимости от текущей температуры
function getTempColor(temp) {
  if (temp < 0) return "blue";
  if (temp <= 15) return "deepskyblue";
  if (temp <= 25) return "limegreen";
  if (temp <= 35) return "orange";
  return "red";
}

// Проверяет, сработала ли защита от перегрева
// Срабатывает, если температура >= MAX_TEMP и защита включена
function checkOverheat(temp, isProtectionEnabled) {
  return temp >= MAX_TEMP && isProtectionEnabled;
}

// Проверяет, сработала ли защита от переохлаждения
// Срабатывает, если температура <= MIN_TEMP и защита включена
function checkFreeze(temp, isProtectionEnabled) {
  return temp <= MIN_TEMP && isProtectionEnabled;
}

export default function App() {
  // Текущая температура (по умолчанию 20°C)
  const [temp, setTemp] = useState(20);
  // Включена ли защита от критических температур (по умолчанию true)
  const [isProtectionEnabled, setIsProtectionEnabled] = useState(true);

  // Вычисляемые флаги срабатывания защит на основе текущих состояний
  const isOverheat = checkOverheat(temp, isProtectionEnabled);
  const isFreeze = checkFreeze(temp, isProtectionEnabled);

  // Увеличение температуры на 1 градус (если нет перегрева)
  const increaseTemp = () => {
    if (isOverheat) return; // Блокировка действия при перегреве
    setTemp(temp + 1);
  };

  // Уменьшение температуры на 1 градус (если нет переохлаждения)
  const decreaseTemp = () => {
    if (isFreeze) return; // Блокировка действия при переохлаждении
    setTemp(temp - 1);
  };

  return (
    <div className="container">
      <div className="circle" style={{ backgroundColor: getTempColor(temp) }}>
        {temp}°C
      </div>

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={isProtectionEnabled}
          onChange={(e) => setIsProtectionEnabled(e.target.checked)}
        />
        Защита от температуры
      </label>

      <div className="buttons">
        <button className="btn" onClick={increaseTemp} disabled={isOverheat}>
          +
        </button>
        <button className="btn" onClick={decreaseTemp} disabled={isFreeze}>
          -
        </button>
      </div>

      {isOverheat && (
        <div className="alert overheat">Сработала защита от перегрева</div>
      )}

      {isFreeze && (
        <div className="alert freeze">Сработала защита от переохлаждения</div>
      )}
    </div>
  );
}
