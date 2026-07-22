import { useEffect, useState } from "react";

const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 2);
targetDate.setHours(12, 35, 21);

const CountdownTimer = () => {
  const getTime = () => {
    const now = new Date();
    const difference = targetDate - now;

    if (difference <= 0) {
      return {
        days: "00",
        hours: "00",
        minutes: "00",
        seconds: "00",
      };
    }

    return {
      days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(
        2,
        "0"
      ),
      hours: String(
        Math.floor((difference / (1000 * 60 * 60)) % 24)
      ).padStart(2, "0"),
      minutes: String(Math.floor((difference / 1000 / 60) % 60)).padStart(
        2,
        "0"
      ),
      seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, "0"),
    };
  };

  const [timeLeft, setTimeLeft] = useState(getTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="timer-wrapper">
      <div className="time-box">
        <h2>{timeLeft.days}</h2>
        <p>DAYS</p>
      </div>

      <div className="time-box">
        <h2>{timeLeft.hours}</h2>
        <p>HRS</p>
      </div>

      <div className="time-box">
        <h2>{timeLeft.minutes}</h2>
        <p>MINS</p>
      </div>

      <div className="time-box">
        <h2>{timeLeft.seconds}</h2>
        <p>SECS</p>
      </div>
    </div>
  );
};

export default CountdownTimer;