import { forwardRef, useState } from 'react'
import { wedding } from '../data/wedding'
import Section from './Section'

const Rsvp = forwardRef(function Rsvp(_props, ref) {
  const [form, setForm] = useState({
    name: '',
    attending: '',
    guests: '0',
    withKids: '',
    kidsCount: '1',
    menu: '',
    drinks: [],
    transfer: '',
    wishes: '',
  })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const toggleDrink = (drink) =>
    setForm((f) => ({
      ...f,
      drinks: f.drinks.includes(drink)
        ? f.drinks.filter((d) => d !== drink)
        : [...f.drinks, drink],
    }))

  // Собираем понятный для письма payload (русские подписи + тема)
  const buildPayload = () => {
    const menuLabels = { meat: 'Мясо', fish: 'Рыба', veg: 'Вегетарианское' }
    const yesNo = (v) => (v === 'yes' ? 'Да' : v === 'no' ? 'Нет' : '—')

    const data = {
      _subject: `RSVP — ${form.name || 'гость'}`,
      Имя: form.name,
      Придёт: yesNo(form.attending),
    }
    if (form.attending === 'yes') {
      data['Гостей с собой'] = form.guests === '0' ? 'только я' : `+${form.guests}`
      data['С детьми'] = yesNo(form.withKids)
      if (form.withKids === 'yes') data['Количество детей'] = form.kidsCount
      data['Меню'] = menuLabels[form.menu] || 'без предпочтений'
      data['Напитки'] = form.drinks.length ? form.drinks.join(', ') : '—'
      data['Нужен трансфер'] = yesNo(form.transfer)
    }
    data['Пожелания'] = form.wishes || '—'
    return data
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const payload = buildPayload()

    // Если в data указан formEndpoint (Formspree) — отправляем туда.
    if (wedding.formEndpoint) {
      try {
        setSending(true)
        const res = await fetch(wedding.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) throw new Error('bad response')
        setSent(true)
      } catch {
        setError('Не удалось отправить. Попробуйте ещё раз или напишите нам напрямую.')
      } finally {
        setSending(false)
      }
    } else {
      // Бэкенд не подключён — выводим в консоль.
      console.log('RSVP:', payload)
      setSent(true)
    }
  }

  return (
    <Section id="rsvp" eyebrow="Будем рады видеть вас" title="Подтверждение">
      <div ref={ref} className="rsvp reveal">
        {sent ? (
          <div className="rsvp-thanks">
            <span className="rsvp-thanks-icon">💌</span>
            <h3>Спасибо!</h3>
            <p>Мы получили ваш ответ. До встречи на празднике!</p>
          </div>
        ) : (
          <form className="rsvp-form" onSubmit={handleSubmit}>
            {wedding.rsvpDeadlineLabel && (
              <p className="rsvp-deadline">
                Пожалуйста, ответьте до <strong>{wedding.rsvpDeadlineLabel}</strong>
              </p>
            )}

            <label className="field">
              <span>Ваше имя</span>
              <input
                type="text"
                required
                placeholder="Имя и фамилия"
                value={form.name}
                onChange={update('name')}
              />
            </label>

            <fieldset className="field">
              <span>Сможете прийти?</span>
              <div className="radio-row">
                <label className={`chip ${form.attending === 'yes' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="attending"
                    value="yes"
                    checked={form.attending === 'yes'}
                    onChange={update('attending')}
                    required
                  />
                  Да, с радостью
                </label>
                <label className={`chip ${form.attending === 'no' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="attending"
                    value="no"
                    checked={form.attending === 'no'}
                    onChange={update('attending')}
                  />
                  К сожалению, нет
                </label>
              </div>
            </fieldset>

            {form.attending === 'yes' && (
              <>
                <label className="field">
                  <span>Будете не один? Сколько человек с вами</span>
                  <select value={form.guests} onChange={update('guests')}>
                    <option value="0">Только я</option>
                    <option value="1">+1</option>
                    <option value="2">+2</option>
                    <option value="3">+3</option>
                  </select>
                </label>

                <fieldset className="field">
                  <span>Будете с детьми?</span>
                  <div className="radio-row">
                    <label className={`chip ${form.withKids === 'yes' ? 'active' : ''}`}>
                      <input
                        type="radio"
                        name="withKids"
                        value="yes"
                        checked={form.withKids === 'yes'}
                        onChange={update('withKids')}
                      />
                      Да, с детьми
                    </label>
                    <label className={`chip ${form.withKids === 'no' ? 'active' : ''}`}>
                      <input
                        type="radio"
                        name="withKids"
                        value="no"
                        checked={form.withKids === 'no'}
                        onChange={update('withKids')}
                      />
                      Без детей
                    </label>
                  </div>
                </fieldset>

                {form.withKids === 'yes' && (
                  <label className="field">
                    <span>Сколько детей</span>
                    <select value={form.kidsCount} onChange={update('kidsCount')}>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                    </select>
                  </label>
                )}

                <label className="field">
                  <span>Предпочтения по меню</span>
                  <select value={form.menu} onChange={update('menu')}>
                    <option value="">Без особых предпочтений</option>
                    <option value="meat">Мясо</option>
                    <option value="fish">Рыба</option>
                    <option value="veg">Вегетарианское</option>
                  </select>
                </label>

                <fieldset className="field">
                  <span>Что предпочитаете из напитков?</span>
                  <div className="radio-row radio-row--wrap">
                    {wedding.drinkOptions.map((drink) => (
                      <label
                        key={drink}
                        className={`chip ${form.drinks.includes(drink) ? 'active' : ''}`}
                      >
                        <input
                          type="checkbox"
                          checked={form.drinks.includes(drink)}
                          onChange={() => toggleDrink(drink)}
                        />
                        {drink}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="field">
                  <span>Нужно место в трансфере из Минска?</span>
                  <div className="radio-row">
                    <label className={`chip ${form.transfer === 'yes' ? 'active' : ''}`}>
                      <input
                        type="radio"
                        name="transfer"
                        value="yes"
                        checked={form.transfer === 'yes'}
                        onChange={update('transfer')}
                      />
                      Да, нужно
                    </label>
                    <label className={`chip ${form.transfer === 'no' ? 'active' : ''}`}>
                      <input
                        type="radio"
                        name="transfer"
                        value="no"
                        checked={form.transfer === 'no'}
                        onChange={update('transfer')}
                      />
                      Доберусь сам
                    </label>
                  </div>
                </fieldset>
              </>
            )}

            <label className="field">
              <span>Пожелания молодожёнам</span>
              <textarea
                rows="3"
                placeholder="Несколько тёплых слов…"
                value={form.wishes}
                onChange={update('wishes')}
              />
            </label>

            {error && <p className="rsvp-error">{error}</p>}

            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? 'Отправляем…' : 'Отправить ответ'}
            </button>
          </form>
        )}

        <p className="rsvp-contact">
          Вопросы? Напишите {wedding.contactName}: {wedding.contactPhone}
        </p>
      </div>
    </Section>
  )
})

export default Rsvp
