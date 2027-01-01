"use client";

import { useState } from "react";
import { Choice, FieldGrid, InputField, Panel, Results, num, parseNum } from "./ui";

const KG_PER_LB = 0.45359237;

function category(bmi: number, overweight: number, obese: number) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < overweight) return "Normal";
  return bmi < obese ? "Overweight" : "Obese";
}

export default function BmiCalculator() {
  const [heightUnit, setHeightUnit] = useState<"cm" | "ft">("cm");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lb">("kg");
  const [cm, setCm] = useState("170");
  const [feet, setFeet] = useState("5");
  const [inches, setInches] = useState("7");
  const [weight, setWeight] = useState("65");

  const c = parseNum(cm, { min: 50, max: 280 });
  const f = parseNum(feet, { min: 1, max: 9 });
  const i = parseNum(inches, { max: 11.99 });
  const w = parseNum(weight, weightUnit === "kg" ? { min: 10, max: 600 } : { min: 22, max: 1320 });

  const height =
    heightUnit === "cm"
      ? c.value
      : f.value === null || i.error
        ? null
        : (f.value * 12 + (i.value ?? 0)) * 2.54;
  const kg = w.value === null ? null : weightUnit === "kg" ? w.value : w.value * KG_PER_LB;

  let result = null;
  if (height !== null && kg !== null) {
    const m2 = (height / 100) ** 2;
    const inUnit = (value: number) => num(Math.round((weightUnit === "kg" ? value : value / KG_PER_LB) * 10) / 10);
    result = {
      bmi: Math.round((kg / m2) * 10) / 10,
      range: `${inUnit(18.5 * m2)} to ${inUnit(22.9 * m2)} ${weightUnit}`,
    };
  }

  return (
    <Panel>
      <FieldGrid>
        <Choice
          legend="Height unit"
          options={[
            ["cm", "cm"],
            ["ft", "ft + in"],
          ]}
          value={heightUnit}
          onChange={setHeightUnit}
        />
        <Choice
          legend="Weight unit"
          options={[
            ["kg", "kg"],
            ["lb", "lb"],
          ]}
          value={weightUnit}
          onChange={setWeightUnit}
        />
        {heightUnit === "cm" ? (
          <InputField label="Height (cm)" value={cm} onChange={setCm} error={c.error} />
        ) : (
          <div className="grid grid-cols-2 gap-3 items-start">
            <InputField label="Feet" value={feet} onChange={setFeet} error={f.error} />
            <InputField label="Inches" value={inches} onChange={setInches} error={i.error} />
          </div>
        )}
        <InputField label={`Weight (${weightUnit})`} value={weight} onChange={setWeight} error={w.error} />
      </FieldGrid>
      <Results
        items={
          result && [
            ["Your BMI", result.bmi.toFixed(1)],
            ["Category (Indian cut-offs)", category(result.bmi, 23, 25)],
            ["Category (WHO international)", category(result.bmi, 25, 30)],
            ["Healthy weight for your height", result.range],
          ]
        }
        note="For adults aged 18 and over. Indian guidelines use lower cut-offs: overweight from 23 and obese from 25. The healthy range shown is BMI 18.5 to 22.9. BMI is a screening guide, not a diagnosis."
      />
    </Panel>
  );
}
