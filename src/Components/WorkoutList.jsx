import { useState } from 'react';

// Ana bileşenden verileri (workouts) ve işlem fonksiyonlarını (onDelete, onUpdate) alıyorum.
function WorkoutList({ workouts, onDelete, onUpdate }) {
  // Hangi satırın düzenlendiğini takip etmek için bir ID state'i tutuyorum.
  const [editingId, setEditingId] = useState(null);
  
  // Düzenleme modundayken inputlardaki geçici verileri tutmak için bir obje state'i oluşturdum.
  const [editData, setEditData] = useState({ name: '', sets: '', reps: '', fatigue: '' });

  // Kullanıcı 'Düzenle' butonuna bastığında bu fonksiyon çalışır.
  const startEditing = (workout) => {
    setEditingId(workout.id); // Tıklanan satırın ID'sini aktif düzenleme ID'si yapıyorum.
    // Inputların içine mevcut verileri dolduruyorum ki kullanıcı neyi değiştirdiğini görsün.
    setEditData({ name: workout.name, sets: workout.sets, reps: workout.reps, fatigue: workout.fatigue });
  };

  // Düzenleme bittip 'Kaydet'e basıldığında çalışır.
  const saveEdit = (id, date) => {
    // Güncellenmiş verileri ana bileşendeki onUpdate fonksiyonuna yolluyorum.
    onUpdate(id, { 
        ...editData, id, date, 
        sets: parseInt(editData.sets), 
        reps: parseInt(editData.reps), 
        fatigue: parseInt(editData.fatigue) 
    });
    setEditingId(null); // İşlem bitince düzenleme modundan çıkıyorum.
  };

  // Yorgunluk seviyesine göre Bootstrap rozet (badge) renklerini dinamik olarak ayarlayan yardımcı fonksiyonum.
  const getFatigueBadge = (level) => {
    if (level >= 8) return <span className="badge rounded-pill bg-danger-subtle text-danger border border-danger-subtle px-3 py-2 fw-medium">{level} - Yüksek</span>;
    if (level >= 5) return <span className="badge rounded-pill bg-warning-subtle text-warning border border-warning-subtle px-3 py-2 fw-medium text-dark">{level} - Orta</span>;
    return <span className="badge rounded-pill bg-success-subtle text-success border border-success-subtle px-3 py-2 fw-medium">{level} - Düşük</span>;
  };

  // Eğer listede hiç eleman yoksa boş bir tablo göstermek yerine bilgi mesajı basıyorum.
  if (workouts.length === 0) {
    return <div className="alert alert-dark text-center border border-secondary text-light">Henüz kaydedilmiş bir antrenman yok.</div>;
  }

  return (
    <div className="table-responsive text-light">
      <h4 className="fw-bold text-uppercase mb-4 mt-2">Antrenman Günlüğü</h4>
      <table className="table table-dark table-hover align-middle text-light border-secondary">
        <thead className="border-bottom border-secondary text-uppercase small text-light opacity-75">
          <tr>
            <th className="pb-3">Tarih</th>
            <th className="pb-3">Egzersiz</th>
            <th className="pb-3">Set x Tekrar</th>
            <th className="pb-3">Yorgunluk</th>
            <th className="pb-3 text-end">İşlemler</th>
          </tr>
        </thead>
        <tbody>
          {workouts.map((workout) => (
            <tr key={workout.id}>
              
              {/* Ternary operatörü (şartlı render) kullanarak satırın düzenleme modunda mı yoksa normal modda mı olduğunu kontrol ediyorum. */}
              {editingId === workout.id ? (
                
                // DÜZENLEME MODU (Satır İçi Form)
                <td colSpan="5">
                  <div className="row g-2 align-items-center py-1">
                    <div className="col-md-3">
                      {/* Düzenleme inputlarını da açık renk yaptım */}
                      <input type="text" className="form-control form-control-sm bg-light text-dark" value={editData.name} onChange={(e) => setEditData({...editData, name: e.target.value})} />
                    </div>
                    <div className="col-md-2">
                      <input type="number" className="form-control form-control-sm bg-light text-dark" value={editData.sets} onChange={(e) => setEditData({...editData, sets: e.target.value})} placeholder="Set" />
                    </div>
                    <div className="col-md-2">
                      <input type="number" className="form-control form-control-sm bg-light text-dark" value={editData.reps} onChange={(e) => setEditData({...editData, reps: e.target.value})} placeholder="Tekrar" />
                    </div>
                    <div className="col-md-2">
                      <input type="number" className="form-control form-control-sm bg-light text-dark" min="1" max="10" value={editData.fatigue} onChange={(e) => setEditData({...editData, fatigue: e.target.value})} placeholder="Yorgunluk" />
                    </div>
                    <div className="col-md-3 text-end">
                      <button className="btn btn-sm btn-success me-2" onClick={() => saveEdit(workout.id, workout.date)}>Kaydet</button>
                      <button className="btn btn-sm btn-outline-light" onClick={() => setEditingId(null)}>İptal</button>
                    </div>
                  </div>
                </td>

              ) : (

                // NORMAL TABLO GÖRÜNÜMÜ
                <>
                  <td className="small text-light opacity-75">{workout.date}</td>
                  <td className="fw-medium">{workout.name}</td>
                  <td>{workout.sets} <span className="text-secondary opacity-50 mx-1">x</span> {workout.reps}</td>
                  <td>{getFatigueBadge(workout.fatigue)}</td>
                  <td className="text-end text-nowrap">
                    <button className="btn btn-sm btn-outline-info border-0 me-2 fw-medium" onClick={() => startEditing(workout)}>Düzenle</button>
                    <button className="btn btn-sm btn-outline-danger border-0 fw-medium" onClick={() => onDelete(workout.id)}>Sil</button>
                  </td>
                </>

              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default WorkoutList;