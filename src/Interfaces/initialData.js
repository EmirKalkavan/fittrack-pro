// Projeyi ilk açtığımda boş görünmemesi ve tasarımı test edebilmem için 
// varsayılan antrenman verilerimi buraya bir dizi (array) olarak tanımladım.
export const defaultWorkouts = [
  {
    id: 1713980000000, // Benzersiz bir kimlik (ID) atadım
    name: "Bench Press",
    sets: 4,
    reps: 10,
    fatigue: 8,
    date: "2023-10-24 18:30" // Tarih ve saati bir arada tutuyorum
  },
  {
    id: 1713980000001,
    name: "Squat",
    sets: 3,
    reps: 12,
    fatigue: 9,
    date: "2023-10-25 19:15"
  },
  {
    id: 1713980000002,
    name: "Yürüyüş",
    sets: 1,
    reps: 30,
    fatigue: 3,
    date: "2023-10-26 10:45"
  },
  {
    id: 1713980000003,
    name: "Plank",
    sets: 3,
    reps: 60,
    fatigue: 6,
    date: "2023-10-26 21:00"
  }
];