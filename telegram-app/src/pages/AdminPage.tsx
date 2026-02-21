import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tournament, LevelTemplate } from '../types';
import { 
  getTournaments, 
  createTournament, 
  startTournament, 
  getTemplates,
  getTournamentPlayers,
  addPlayer,
  finishTournament
} from '../api';
import { useUser } from '../context/UserContext';

export default function AdminPage() {
  const { user } = useUser();
  const navigate = useNavigate();
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [templates, setTemplates] = useState<LevelTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [activeTournament, setActiveTournament] = useState<Tournament | null>(null);
  const [players, setPlayers] = useState<any[]>([]);
  
  const [form, setForm] = useState({
    title: '',
    description: '',
    start_time: '',
    max_players: '',
    scoring_type: 'standard',
    points_1: '100',
    points_2: '70',
    points_3: '50',
    points_participation: '10',
    bounty_points: '10',
    rebuy_cost: '',
    starting_stack: '10000',
    template_id: '',
  });

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/');
      return;
    }
    loadData();
  }, [user]);

  const loadData = async () => {
    try {
      const [tournamentData, templateData] = await Promise.all([
        getTournaments(),
        getTemplates(),
      ]);
      setTournaments(tournamentData);
      setTemplates(templateData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!user || !form.title || !form.start_time) return;
    
    try {
      const scoring_settings: any = {
        places: {
          '1': parseInt(form.points_1),
          '2': parseInt(form.points_2),
          '3': parseInt(form.points_3),
        },
        points_for_participation: parseInt(form.points_participation),
      };
      
      if (form.scoring_type === 'bounty') {
        scoring_settings.bounty_points = parseInt(form.bounty_points);
      }

      await createTournament({
        title: form.title,
        description: form.description,
        start_time: form.start_time,
        max_players: form.max_players ? parseInt(form.max_players) : null,
        scoring_type: form.scoring_type,
        scoring_settings,
        rebuy_cost: form.rebuy_cost ? parseInt(form.rebuy_cost) : null,
        starting_stack: parseInt(form.starting_stack),
        template_id: form.template_id ? parseInt(form.template_id) : null,
        created_by: user.id,
      });
      
      setShowCreate(false);
      loadData();
      setForm({
        title: '',
        description: '',
        start_time: '',
        max_players: '',
        scoring_type: 'standard',
        points_1: '100',
        points_2: '70',
        points_3: '50',
        points_participation: '10',
        bounty_points: '10',
        rebuy_cost: '',
        starting_stack: '10000',
        template_id: '',
      });
    } catch (error) {
      alert('Ошибка создания турнира');
    }
  };

  const handleStart = async (id: number) => {
    try {
      await startTournament(id);
      loadData();
    } catch (error) {
      alert('Ошибка запуска');
    }
  };

  const handleViewPlayers = async (tournament: Tournament) => {
    try {
      const data = await getTournamentPlayers(tournament.id);
      setPlayers(data);
      setActiveTournament(tournament);
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div className="loading">Загрузка...</div>;
  if (user?.role !== 'admin') return null;

  const active = tournaments.filter(t => t.status === 'active');
  const upcoming = tournaments.filter(t => t.status === 'upcoming');
  const finished = tournaments.filter(t => t.status === 'finished');

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2>Админ-панель</h2>
        <button className="btn btn-primary" onClick={() => setShowCreate(!showCreate)}>
          {showCreate ? 'Отмена' : '+ Турнир'}
        </button>
      </div>

      {showCreate && (
        <div className="card" style={{ marginBottom: 16 }}>
          <h3 style={{ marginBottom: 16 }}>Создание турнира</h3>
          
          <div style={{ display: 'grid', gap: 12 }}>
            <div>
              <label className="label">Название *</label>
              <input 
                className="input" 
                value={form.title}
                onChange={(e) => setForm({...form, title: e.target.value})}
                placeholder="Название турнира"
              />
            </div>
            
            <div>
              <label className="label">Дата и время *</label>
              <input 
                className="input" 
                type="datetime-local"
                value={form.start_time}
                onChange={(e) => setForm({...form, start_time: e.target.value})}
              />
            </div>
            
            <div>
              <label className="label">Описание</label>
              <textarea 
                className="input"
                value={form.description}
                onChange={(e) => setForm({...form, description: e.target.value})}
                rows={2}
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <div>
                <label className="label">Макс. игроков</label>
                <input 
                  className="input" 
                  type="number"
                  value={form.max_players}
                  onChange={(e) => setForm({...form, max_players: e.target.value})}
                />
              </div>
              <div>
                <label className="label">Начальный стек</label>
                <input 
                  className="input" 
                  type="number"
                  value={form.starting_stack}
                  onChange={(e) => setForm({...form, starting_stack: e.target.value})}
                />
              </div>
            </div>
            
            <div>
              <label className="label">Тип начисления очков</label>
              <select 
                className="input"
                value={form.scoring_type}
                onChange={(e) => setForm({...form, scoring_type: e.target.value})}
              >
                <option value="standard">Обычный</option>
                <option value="bounty">Баунти</option>
              </select>
            </div>
            
            {form.scoring_type === 'bounty' && (
              <div>
                <label className="label">Очки за баунти</label>
                <input 
                  className="input" 
                  type="number"
                  value={form.bounty_points}
                  onChange={(e) => setForm({...form, bounty_points: e.target.value})}
                />
              </div>
            )}
            
            <div>
              <label className="label">Шаблон</label>
              <select 
                className="input"
                value={form.template_id}
                onChange={(e) => setForm({...form, template_id: e.target.value})}
              >
                <option value="">Без шаблона</option>
                {templates.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
            
            <button className="btn btn-primary" onClick={handleCreate}>
              Создать турнир
            </button>
          </div>
        </div>
      )}

      {active.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 12, color: 'var(--success)' }}>Активные турниры</h3>
          {active.map(t => (
            <div key={t.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{t.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    ID: {t.id}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button 
                    className="btn btn-secondary" 
                    onClick={() => navigate(`/admin/tournament/${t.id}`)}
                  >
                    Управление
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {upcoming.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 12 }}>Предстоящие турниры</h3>
          {upcoming.map(t => (
            <div key={t.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{t.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    {new Date(t.start_time).toLocaleString('ru-RU')}
                  </div>
                </div>
                <button className="btn btn-success" onClick={() => handleStart(t.id)}>
                  Начать
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {finished.length > 0 && (
        <div>
          <h3 style={{ marginBottom: 12, color: 'var(--text-secondary)' }}>Завершённые</h3>
          {finished.slice(0, 5).map(t => (
            <div key={t.id} className="card">
              <div style={{ fontWeight: 600 }}>{t.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                {new Date(t.start_time).toLocaleDateString('ru-RU')}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
