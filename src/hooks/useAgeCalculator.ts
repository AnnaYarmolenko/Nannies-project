import { useMemo } from 'react';

export function AgeCalculator(birthday: string) {
  // Розрахунок віку тільки при зміні дати народження
  return useMemo(() => {
    const today = new Date();
    const birthDateObj = new Date(birthday);

    let currentAge = today.getFullYear() - birthDateObj.getFullYear();
    const monthDiff = today.getMonth() - birthDateObj.getMonth();

    // Корегування, якщо день народження ще не наступив в цьому році
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDateObj.getDate())
    ) {
      currentAge--;
    }

    return currentAge;
  }, [birthday]);
}
