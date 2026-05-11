import { useState } from 'react';
import WorkoutForm from '../Components/WorkoutForm';
import WorkoutList from '../Components/WorkoutList';
import { defaultWorkouts } from '../Interfaces/initialData';

function Dashboard() {
  // Projenin ANA VERİ MERKEZİ (State'i) burası. Başlangıç verilerimi initialData dosyasından çekiyorum.
  const [workouts, setWorkouts] = useState(defaultWorkouts);

  // CRUD - C (CREATE / Ekleme): Yeni veriyi spread operatörü (...) ile mevcut listenin en başına ekliyorum.
  const addWorkout = (newWorkout) => setWorkouts([newWorkout, ...workouts]);
  
  // CRUD - D (DELETE / Silme): Gelen ID'ye eşit olmayanları filtreleyip yeni bir dizi oluşturuyorum.
  const deleteWorkout = (id) => setWorkouts(workouts.filter(w => w.id !== id));
  
  // CRUD - U (UPDATE / Güncelleme): Listede geziyorum, ID eşleşirse yeni veriyi koyuyorum, eşleşmezse eskiyi bırakıyorum.
  const updateWorkout = (id, updated) => setWorkouts(workouts.map(w => w.id === id ? updated : w));

  // Toplam yorgunluğu eleman sayısına bölerek ortalama yorgunluğu hesaplayan küçük bir algoritma yazdım.
  const averageFatigue = workouts.length > 0 
    ? (workouts.reduce((acc, curr) => acc + curr.fatigue, 0) / workouts.length).toFixed(1)
    : 0;

  return (
    <div className="bg-dark min-vh-100 text-light pb-5 pt-4">
      <div className="container">
        
        {/* Üst Panel: Başlık ve Dinamik İstatistikler */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 pb-3 border-bottom border-secondary">
          <h2 className="fw-bold tracking-wider mb-3 mb-md-0 text-light">FITTRACK PRO</h2>
          
          <div className="d-flex gap-4">
            <div className="text-end">
                <div className="text-uppercase small text-secondary fw-medium mb-1">Toplam Egzersiz</div>
                <div className="text-light fw-bold fs-4">{workouts.length}</div>
            </div>
            <div className="text-end border-start border-secondary ps-4">
                <div className="text-uppercase small text-secondary fw-medium mb-1">Ort. Yorgunluk</div>
                <div className="text-light fw-bold fs-4">{averageFatigue}</div>
            </div>
          </div>
        </div>

        {/* Ana İçerik: Bileşenlerimi (Components) burada çağırıp prop'larını yolluyorum */}
        <div className="row g-4 mt-2">
          <div className="col-12 col-xl-10 mx-auto">
             <div className="card border-0 bg-secondary bg-opacity-10 shadow-sm p-4 h-100 rounded-3">
                <div className="card-body p-0">
                    {/* Liste bileşenine verileri ve sil/güncelle fonksiyonlarını gönderdim */}
                    <WorkoutList workouts={workouts} onDelete={deleteWorkout} onUpdate={updateWorkout} />
                    
                    {/* Form bileşenine sadece ekleme fonksiyonunu gönderdim */}
                    <WorkoutForm onAdd={addWorkout} />
                </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;