"use client";

import Image from "next/image";
import styles from "./page.module.css";
import { Chart as ChartJS } from "chart.js/auto";
import { Line } from "react-chartjs-2";
import data from "./data/data.json";

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.dataCard}>
        <Line
          data={{
            labels: data.labels,
            datasets: [
            {
                label: "Revenue",
                data: data.values,
            },
            ],
          }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
          }}
        ></Line>
      </div>
      <div id={styles.bottomNav}>
        <div className={styles.logo}>
        </div>

        <div id={styles.stockDescription}>
          <em>Apple</em>
          <p>
            This is one of the companies of all time. They were founded early on
            in the company's history, and have since made somewhere in the range
            of $0-$1T in their multisecond history.
          </p>
        </div>
      </div>
    </div>
  );
}
