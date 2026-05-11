import { useState } from 'react';

// Ana bileşenden (Dashboard) 'onAdd' fonksiyonunu prop olarak alıyorum
function WorkoutForm({ onAdd }) {
  // Kullanıcının forma girdiği verileri anlık olarak tutmak için React State'lerini tanımladım.
  const [name, setName] = useState('');
  const [sets, setSets] = useState(''); 
  const [reps, setReps] = useState(''); 
  const [fatigue, setFatigue] = useState(5); // Yorgunluk seviyesi varsayılan olarak 5'ten başlasın istedim.

  // Form gönderildiğinde (Kaydet butonuna basıldığında) çalışacak ana fonksiyonum
  const handleSubmit = (e) => {
    e.preventDefault(); // Sayfanın gereksiz yere yenilenmesini engelliyorum.
    
    // Basit bir validasyon (doğrulama) ekledim. Boş alan varsa uyarı veriyorum.
    if (!name || !sets || !reps) return alert('Lütfen egzersiz adı, set ve tekrarı doldurun!');

    // O anki tarihi ve saati alıp istediğim formata çeviriyorum.
    const now = new Date();
    const dateString = now.toISOString().slice(0, 10) + ' ' + now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

    // Yeni eklenecek antrenman objesini oluşturuyorum.
    const newWorkout = {
      id: Date.now(), // Benzersiz ID için anlık zaman damgasını kullandım.
      name,
      sets: parseInt(sets), // Matematiksel işlemler için metinleri tam sayıya (Integer) çevirdim.
      reps: parseInt(reps),
      fatigue: parseInt(fatigue),
      date: dateString
    };

    // Oluşturduğum bu yeni veriyi, prop olarak gelen onAdd fonksiyonu ile ana listeye gönderiyorum.
    onAdd(newWorkout);
    
    // İşlem bittikten sonra yeni bir kayıt için formu tertemiz yapıyorum.
    setName(''); setSets(''); setReps(''); setFatigue(5);
  };

  return (
    <div className="card shadow-sm border-secondary bg-dark text-light mt-4 rounded-3 mb-3">
      <div className="card-body p-4">
        <form onSubmit={handleSubmit}>
          
          <div className="mb-3">
            <label className="form-label small text-secondary">Egzersiz Adı</label>
            {/* Input renklerini açık renk (bg-light text-dark) yaparak belirginleştirdim */}
            <input type="text" className="form-control bg-light text-dark" placeholder="Örn: Bench Press" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          
          <div className="row mb-3 g-3">
            <div className="col-md-6">
              <label className="form-label small text-secondary">Set Sayısı</label>
              <input type="number" className="form-control bg-light text-dark" placeholder="Örn: 4" min="1" value={sets} onChange={(e) => setSets(e.target.value)} />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Tekrar Sayısı</label>
              <input type="number" className="form-control bg-light text-dark" placeholder="Örn: 12" min="1" value={reps} onChange={(e) => setReps(e.target.value)} />
            </div>
          </div>
          
          <div className="mb-4">
            <label className="form-label small text-secondary">Yorgunluk (1-10)</label>
            <div className="d-flex align-items-center">
                {/* Slider'ı yorgunluk hissini görselleştirmek için bıraktım */}
                <input type="range" className="form-range me-3 flex-grow-1" min="1" max="10" value={fatigue} onChange={(e) => setFatigue(e.target.value)} />
                <span className="badge bg-secondary rounded-pill px-3 py-2 fw-medium fs-6">{fatigue}</span>
            </div>
          </div>
          
          <button type="submit" className="btn btn-secondary w-100 fw-bold py-2 text-uppercase tracking-wider">Kaydet</button>
        </form>
      </div>
    </div>
  );
}

export default WorkoutForm;