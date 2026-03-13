import React, { useMemo } from "react";
import { View, ScrollView } from "react-native";
import Svg, { Rect, Line, Text as SvgText } from "react-native-svg";

export default function OrderBook() {
  const topPadding = 20; // Відступ зверху для осі Y та заголовку
  const leftPadding = 50; // Відступ зліва для осі Y
  const chartHeight = 700; // Висота графіка
  const barWidth = 40; // Ширина кожного біну
  const verticalMilestone = leftPadding + 1500; // 1500px (Or -50 if dont need)
 
  // Dataset з позиціями
  const rows = [
    {
        "side": "short",
        "position": 1000000.0,
        "price": 88097.0
    },
    {
        "side": "short",
        "position": 1030000.0,
        "price": 130922.0
    },
    {
        "side": "long",
        "position": 1040000.0,
        "price": 0.0
    },
    {
        "side": "long",
        "position": 1040000.0,
        "price": 64157.0
    },
    {
        "side": "short",
        "position": 1040000.0,
        "price": 72920.0
    },
    {
        "side": "short",
        "position": 1080000.0,
        "price": 122085.0
    },
    {
        "side": "short",
        "position": 1080000.0,
        "price": 158267.0
    },
    {
        "side": "long",
        "position": 1080000.0,
        "price": 40679.0
    },
    {
        "side": "short",
        "position": 1110000.0,
        "price": 74193.0
    },
    {
        "side": "long",
        "position": 1120000.0,
        "price": 0.0
    },
    {
        "side": "long",
        "position": 1120000.0,
        "price": 55715.0
    },
    {
        "side": "long",
        "position": 1130000.0,
        "price": 0.0
    },
    {
        "side": "short",
        "position": 1130000.0,
        "price": 98884.0
    },
    {
        "side": "short",
        "position": 1130000.0,
        "price": 324846.0
    },
    {
        "side": "short",
        "position": 1130000.0,
        "price": 324846.0
    },
    {
        "side": "long",
        "position": 1140000.0,
        "price": 43872.0
    },
    {
        "side": "short",
        "position": 1140000.0,
        "price": 98630.0
    },
    {
        "side": "short",
        "position": 1170000.0,
        "price": 80347.0
    },
    {
        "side": "long",
        "position": 1200000.0,
        "price": 22278.0
    },
    {
        "side": "long",
        "position": 1200000.0,
        "price": 45966.0
    },
    {
        "side": "long",
        "position": 1220000.0,
        "price": 61952.0
    },
    {
        "side": "long",
        "position": 1230000.0,
        "price": 0.0
    },
    {
        "side": "short",
        "position": 1230000.0,
        "price": 77594.0
    },
    {
        "side": "short",
        "position": 1230000.0,
        "price": 183466.0
    },
    {
        "side": "short",
        "position": 1230000.0,
        "price": 98556.0
    },
    {
        "side": "long",
        "position": 1230000.0,
        "price": 57931.0
    },
    {
        "side": "short",
        "position": 1240000.0,
        "price": 79700.0
    },
    {
        "side": "long",
        "position": 1250000.0,
        "price": 0.0
    },
    {
        "side": "short",
        "position": 1250000.0,
        "price": 190258.0
    },
    {
        "side": "long",
        "position": 1250000.0,
        "price": 0.0
    },
    {
        "side": "long",
        "position": 1260000.0,
        "price": 55799.0
    },
    {
        "side": "short",
        "position": 1260000.0,
        "price": 143771.0
    },
    {
        "side": "short",
        "position": 1270000.0,
        "price": 99684.0
    },
    {
        "side": "short",
        "position": 1280000.0,
        "price": 86935.0
    },
    {
        "side": "short",
        "position": 1300000.0,
        "price": 74070.0
    },
    {
        "side": "long",
        "position": 1300000.0,
        "price": 0.0
    },
    {
        "side": "long",
        "position": 1300000.0,
        "price": 0.0
    },
    {
        "side": "long",
        "position": 1300000.0,
        "price": 67274.0
    },
    {
        "side": "short",
        "position": 1310000.0,
        "price": 148514.0
    },
    {
        "side": "long",
        "position": 1320000.0,
        "price": 66278.0
    },
    {
        "side": "long",
        "position": 1350000.0,
        "price": 0.0
    },
    {
        "side": "short",
        "position": 1350000.0,
        "price": 90032.0
    },
    {
        "side": "long",
        "position": 1360000.0,
        "price": 35712.0
    },
    {
        "side": "long",
        "position": 1380000.0,
        "price": 48373.0
    },
    {
        "side": "long",
        "position": 1380000.0,
        "price": 45667.0
    },
    {
        "side": "short",
        "position": 1380000.0,
        "price": 73492.0
    },
    {
        "side": "long",
        "position": 1380000.0,
        "price": 25047.0
    },
    {
        "side": "long",
        "position": 1380000.0,
        "price": 15351.0
    },
    {
        "side": "short",
        "position": 1390000.0,
        "price": 135187.0
    },
    {
        "side": "long",
        "position": 1390000.0,
        "price": 64972.0
    },
    {
        "side": "short",
        "position": 1410000.0,
        "price": 183596.0
    },
    {
        "side": "long",
        "position": 1430000.0,
        "price": 57360.0
    },
    {
        "side": "long",
        "position": 1430000.0,
        "price": 0.0
    },
    {
        "side": "short",
        "position": 1440000.0,
        "price": 100237.0
    },
    {
        "side": "long",
        "position": 1450000.0,
        "price": 54598.0
    },
    {
        "side": "short",
        "position": 1450000.0,
        "price": 93436.0
    },
    {
        "side": "short",
        "position": 1480000.0,
        "price": 80907.0
    },
    {
        "side": "short",
        "position": 1490000.0,
        "price": 76802.0
    },
    {
        "side": "long",
        "position": 1510000.0,
        "price": 60365.0
    },
    {
        "side": "long",
        "position": 1520000.0,
        "price": 35360.0
    },
    {
        "side": "long",
        "position": 1520000.0,
        "price": 40275.0
    },
    {
        "side": "long",
        "position": 1530000.0,
        "price": 14272.0
    },
    {
        "side": "long",
        "position": 1550000.0,
        "price": 0.0
    },
    {
        "side": "long",
        "position": 1570000.0,
        "price": 0.0
    },
    {
        "side": "short",
        "position": 1590000.0,
        "price": 83037.0
    },
    {
        "side": "short",
        "position": 1640000.0,
        "price": 332722.0
    },
    {
        "side": "short",
        "position": 1640000.0,
        "price": 79513.0
    },
    {
        "side": "short",
        "position": 1650000.0,
        "price": 121662.0
    },
    {
        "side": "short",
        "position": 1650000.0,
        "price": 105793.0
    },
    {
        "side": "short",
        "position": 1660000.0,
        "price": 99777.0
    },
    {
        "side": "long",
        "position": 1670000.0,
        "price": 55560.0
    },
    {
        "side": "long",
        "position": 1710000.0,
        "price": 0.0
    },
    {
        "side": "short",
        "position": 1720000.0,
        "price": 134015.0
    },
    {
        "side": "short",
        "position": 1720000.0,
        "price": 128457.0
    },
    {
        "side": "long",
        "position": 1730000.0,
        "price": 44991.0
    },
    {
        "side": "short",
        "position": 1730000.0,
        "price": 88731.0
    },
    {
        "side": "long",
        "position": 1740000.0,
        "price": 28487.0
    },
    {
        "side": "short",
        "position": 1740000.0,
        "price": 71411.0
    },
    {
        "side": "short",
        "position": 1740000.0,
        "price": 135227.0
    },
    {
        "side": "short",
        "position": 1750000.0,
        "price": 135939.0
    },
    {
        "side": "short",
        "position": 1760000.0,
        "price": 90558.0
    },
    {
        "side": "short",
        "position": 1760000.0,
        "price": 74710.0
    },
    {
        "side": "short",
        "position": 1770000.0,
        "price": 73059.0
    },
    {
        "side": "short",
        "position": 1800000.0,
        "price": 76718.0
    },
    {
        "side": "short",
        "position": 1810000.0,
        "price": 106565.0
    },
    {
        "side": "short",
        "position": 1810000.0,
        "price": 4174417.0
    },
    {
        "side": "short",
        "position": 1820000.0,
        "price": 106525.0
    },
    {
        "side": "short",
        "position": 1830000.0,
        "price": 102194.0
    },
    {
        "side": "long",
        "position": 1860000.0,
        "price": 64459.0
    },
    {
        "side": "long",
        "position": 1870000.0,
        "price": 0.0
    },
    {
        "side": "long",
        "position": 1880000.0,
        "price": 0.0
    },
    {
        "side": "long",
        "position": 1920000.0,
        "price": 39286.0
    },
    {
        "side": "long",
        "position": 1970000.0,
        "price": 0.0
    },
    {
        "side": "long",
        "position": 1980000.0,
        "price": 0.0
    },
    {
        "side": "long",
        "position": 2009999.9999999998,
        "price": 54214.0
    },
    {
        "side": "long",
        "position": 2020000.0,
        "price": 57382.0
    },
    {
        "side": "long",
        "position": 2080000.0,
        "price": 50723.0
    },
    {
        "side": "long",
        "position": 2080000.0,
        "price": 57236.0
    },
    {
        "side": "long",
        "position": 2080000.0,
        "price": 59855.0
    },
    {
        "side": "short",
        "position": 2080000.0,
        "price": 104851.0
    },
    {
        "side": "long",
        "position": 2080000.0,
        "price": 36354.0
    },
    {
        "side": "short",
        "position": 2080000.0,
        "price": 146672.0
    },
    {
        "side": "long",
        "position": 2089999.9999999998,
        "price": 44587.0
    },
    {
        "side": "short",
        "position": 2089999.9999999998,
        "price": 72102.0
    },
    {
        "side": "long",
        "position": 2100000.0,
        "price": 0.0
    },
    {
        "side": "long",
        "position": 2140000.0,
        "price": 22929.0
    },
    {
        "side": "short",
        "position": 2140000.0,
        "price": 153842.0
    },
    {
        "side": "long",
        "position": 2150000.0,
        "price": 18250.0
    },
    {
        "side": "long",
        "position": 2150000.0,
        "price": 20007.0
    },
    {
        "side": "long",
        "position": 2180000.0,
        "price": 894.79
    },
    {
        "side": "short",
        "position": 2220000.0,
        "price": 116498.0
    },
    {
        "side": "short",
        "position": 2220000.0,
        "price": 70138.0
    },
    {
        "side": "long",
        "position": 2240000.0,
        "price": 0.0
    },
    {
        "side": "short",
        "position": 2270000.0,
        "price": 91164.0
    },
    {
        "side": "long",
        "position": 2270000.0,
        "price": 0.0
    },
    {
        "side": "long",
        "position": 2340000.0,
        "price": 65145.0
    },
    {
        "side": "short",
        "position": 2340000.0,
        "price": 249674.0
    },
    {
        "side": "short",
        "position": 2340000.0,
        "price": 100586.0
    },
    {
        "side": "short",
        "position": 2350000.0,
        "price": 85702.0
    },
    {
        "side": "short",
        "position": 2380000.0,
        "price": 90467.0
    },
    {
        "side": "short",
        "position": 2410000.0,
        "price": 70172.0
    },
    {
        "side": "long",
        "position": 2430000.0,
        "price": 60230.0
    },
    {
        "side": "short",
        "position": 2430000.0,
        "price": 73111.0
    },
    {
        "side": "short",
        "position": 2430000.0,
        "price": 85663.0
    },
    {
        "side": "long",
        "position": 2450000.0,
        "price": 21437.0
    },
    {
        "side": "long",
        "position": 2460000.0,
        "price": 42968.0
    },
    {
        "side": "long",
        "position": 2480000.0,
        "price": 0.0
    },
    {
        "side": "short",
        "position": 2490000.0,
        "price": 109684.0
    },
    {
        "side": "long",
        "position": 2570000.0,
        "price": 57822.0
    },
    {
        "side": "long",
        "position": 2600000.0,
        "price": 0.0
    },
    {
        "side": "short",
        "position": 2640000.0,
        "price": 71891.0
    },
    {
        "side": "long",
        "position": 2660000.0,
        "price": 0.0
    },
    {
        "side": "long",
        "position": 2680000.0,
        "price": 52000.0
    },
    {
        "side": "long",
        "position": 2680000.0,
        "price": 0.0
    },
    {
        "side": "short",
        "position": 2700000.0,
        "price": 74886.0
    },
    {
        "side": "short",
        "position": 2750000.0,
        "price": 87831.0
    },
    {
        "side": "long",
        "position": 2770000.0,
        "price": 17484.0
    },
    {
        "side": "short",
        "position": 2770000.0,
        "price": 106711.0
    },
    {
        "side": "short",
        "position": 2770000.0,
        "price": 83651.0
    },
    {
        "side": "long",
        "position": 2770000.0,
        "price": 40244.0
    },
    {
        "side": "long",
        "position": 2770000.0,
        "price": 25247.0
    },
    {
        "side": "long",
        "position": 2770000.0,
        "price": 61217.0
    },
    {
        "side": "short",
        "position": 2770000.0,
        "price": 133005.0
    },
    {
        "side": "long",
        "position": 2770000.0,
        "price": 64126.0
    },
    {
        "side": "short",
        "position": 2770000.0,
        "price": 97492.0
    },
    {
        "side": "short",
        "position": 2810000.0,
        "price": 78501.0
    },
    {
        "side": "short",
        "position": 2920000.0,
        "price": 95196.0
    }
];

  // Налаштування бінів по X (цінові проміжки)
  const step = 3000;
  const minPrice = 40000;
  const maxPrice = 121000;

  // 🧠 Формуємо біні та сумуємо long/short в кожному
  const bins = useMemo(() => {
    const result = [];
    for (let level = minPrice; level < maxPrice; level += step) {
      const upper = level + step;
      const sumLong = rows
        .filter(
          (r) =>
            r.side === "long" &&
            r.price !== null &&
            r.price >= level &&
            r.price < upper
        )
        .reduce((acc, r) => acc + r.position, 0);
      const sumShort = rows
        .filter(
          (r) =>
            r.side === "short" &&
            r.price !== null &&
            r.price >= level &&
            r.price < upper
        )
        .reduce((acc, r) => acc + r.position, 0);
      result.push({ price: level, long: sumLong, short: sumShort });
    }
    return result;
  }, [rows]);

  // 📊 Масштаб Y
  const maxValue =
    Math.max(...bins.map((b) => Math.max(b.long, b.short))) * 1.15;

  // 🔢 Формат чисел для осі Y
  const formatNumber = (num: number) => {
    if (!num) return "-";
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "M";
    if (num >= 1_000) return (num / 1_000).toFixed(1) + "K";
    return Math.round(num).toString();
  };

  return (
    <View style={{ flex: 1, backgroundColor: "black" }}>
      <ScrollView horizontal>
        <View style={{ padding: 20 }}>
          <Svg
            width={bins.length * (barWidth + 20) + leftPadding}
            height={chartHeight + topPadding + 60}
          >
            {/* Xaxis line */}
            <Line
              x1={leftPadding}
              y1={topPadding + chartHeight}
              x2={bins.length * (barWidth + 20) + leftPadding}
              y2={topPadding + chartHeight}
              stroke="white"
            />
            {/* Yaxis line */}
            <Line
              x1={leftPadding}
              y1={topPadding}
              x2={leftPadding}
              y2={topPadding + chartHeight}
              stroke="white"
            />

            {/* Y axis milestones & grid configuration */}
            {Array.from({ length: 6 }).map((_, i) => {
              const value = (maxValue / 5) * i;
              const y = topPadding + chartHeight - (value / maxValue) * chartHeight;
              return (
                <React.Fragment key={`y-${i}`}>
                  <Line
                    x1={verticalMilestone}
                    y1={y}
                    x2={leftPadding}
                    y2={y}
                    stroke="white"
                  />
                  <SvgText x={7} y={y + 4} fontSize="12" fill="white">
                    {formatNumber(value)}
                  </SvgText>
                </React.Fragment>
              );
            })}

            {/* === БАРИ === */}
            {bins.map((bin, index) => {
              const x = leftPadding + index * (barWidth + 10); 
              const longHeight = bin.long ? (bin.long / maxValue) * chartHeight : 0; // Long chart height (green)
              const shortHeight = bin.short ? (bin.short / maxValue) * chartHeight : 0; // Short chart height (red)

              return (
                <React.Fragment key={index}>
                  {/* Long (зелений) */}
                  {longHeight > 0 && (
                    <Rect
                      x={x + barWidth / 4}
                      y={topPadding + chartHeight - longHeight}
                      width={barWidth / 2}
                      height={longHeight}
                      fill="#00FF88"
                    />
                  )}

                  {/* Short (червоний) */}
                  {shortHeight > 0 && (
                    <Rect
                      x={x + barWidth / 4}
                      y={topPadding + chartHeight - shortHeight}
                      width={barWidth / 2}
                      height={shortHeight}
                      fill="#FF4444"
                    />
                  )}

                  {/* Віха X */}
                  <Line
                    x1={x + barWidth / 2}
                    y1={topPadding + chartHeight}
                    x2={x + barWidth / 2}
                    y2={topPadding + chartHeight + 5}
                    stroke="white"
                  />

                  {/* Ціна біну */}
                  <SvgText
                    x={x}
                    y={topPadding + chartHeight + 20}
                    fontSize="10"
                    fill="white"
                  >
                    {bin.price}
                  </SvgText>
                </React.Fragment>
              );
            })}
          </Svg>
        </View>
      </ScrollView>
    </View>
  );
}