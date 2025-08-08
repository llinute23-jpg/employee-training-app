import React, { useState } from 'react'

export default function App() {
  const initialModules = [
    {
      id: 'omelette-text',
      type: 'text',
      title: 'How to make an omelette — Steps',
      content: [
        'Crack 2–3 eggs into a bowl.',
        'Add a pinch of salt and pepper. Whisk thoroughly.',
        'Heat a non-stick pan on medium heat with a bit of butter or oil.',
        'Pour in the eggs and cook until mostly set. Fold and serve.'
      ]
    },
    {
      id: 'omelette-video',
      type: 'video',
      title: 'Omelette Video Tutorial',
      url: 'https://www.youtube.com/embed/s10etP1p2bU'
    },
    {
      id: 'omelette-quiz',
      type: 'quiz',
      title: 'Omelette Quiz',
      question: 'What should you do before pouring eggs into the pan?',
      options: ['Heat the pan', 'Serve the omelette', 'Eat a sandwich'],
      correctIndex: 0
    },
    {
      id: 'email-text',
      type: 'text',
      title: 'Set up your company email — Steps',
      content: [
        'Open your email client (Outlook/Gmail web).',
        'Go to Settings → Accounts → Add account.',
        'Enter your company email and temporary password.',
        'Follow the on-screen prompts to complete setup.'
      ]
    },
    {
      id: 'email-video',
      type: 'video',
      title: 'Company Email Setup (Demo)',
      url: 'https://www.youtube.com/embed/3GwjfUFyY6M'
    },
    {
      id: 'email-quiz',
      type: 'quiz',
      title: 'Email Setup Quiz',
      question: 'Where do you usually add a new account in most clients?',
      options: ['Settings → Accounts', 'File → Print', 'Help → About'],
      correctIndex: 0
    }
  ]

  const [modules, setModules] = useState(initialModules)
  const [index, setIndex] = useState(0)
  const [adminMode, setAdminMode] = useState(false)
  const [helpMode, setHelpMode] = useState(true)
  const [learningStyle, setLearningStyle] = useState('visual')
  const [answers, setAnswers] = useState({})

  const current = modules[index]
  const progressPercent = Math.round(((index + 1) / modules.length) * 100)

  function next() {
    if (current.type === 'quiz') {
      const ans = answers[current.id]
      if (ans === undefined) return alert('Please select an answer before proceeding.')
      if (ans !== current.correctIndex) return alert('That answer is incorrect — try again.')
    }
    setIndex(i => Math.min(i + 1, modules.length - 1))
  }

  function prev() {
    setIndex(i => Math.max(i - 1, 0))
  }

  function selectAnswer(idx) {
    setAnswers(a => ({ ...a, [current.id]: idx }))
  }

  function addModule(newModule) {
    setModules(m => [...m, { ...newModule, id: (newModule.type + '-' + Date.now()) }])
    alert('Module added (in-memory only for this demo).')
  }

  return (
    <div className='container'>
      <div className='header'>
        <h1>Training App Demo</h1>
        <div>
          <label style={{marginRight:8}}>Learning style:</label>
          <select value={learningStyle} onChange={e => setLearningStyle(e.target.value)}>
            <option value='visual'>Visual</option>
            <option value='text'>Text</option>
          </select>
          <button onClick={() => setHelpMode(h => !h)}>{helpMode ? 'Disable help' : 'Enable help'}</button>
          <button onClick={() => setAdminMode(a => !a)}>{adminMode ? 'Exit Admin' : 'Enter Admin'}</button>
        </div>
      </div>

      <div style={{marginTop:12}}>
        <div className='progress-bar'><div className='progress' style={{width: progressPercent + '%'}} /></div>
        <p style={{marginTop:6}}>{progressPercent}% complete</p>
      </div>

      <div className='module'>
        <h2>{current.title}</h2>

        {current.type === 'text' && (
          <div>
            {current.content.map((s, i) => <p key={i}>{s} {helpMode && <em style={{color:'#6b7280'}}> (Tip)</em>}</p>)}
          </div>
        )}

        {current.type === 'video' && learningStyle === 'visual' && (
          <div style={{marginTop:8}}>
            <iframe width='100%' height='360' src={current.url} title={current.title} frameBorder='0' allowFullScreen></iframe>
          </div>
        )}

        {current.type === 'quiz' && (
          <div style={{marginTop:8}}>
            <p style={{fontWeight:600}}>{current.question}</p>
            {current.options.map((opt, i) => (
              <div key={i} style={{marginTop:6}}>
                <button onClick={() => selectAnswer(i)} style={{background: answers[current.id]===i ? '#eef2ff' : '#fff'}}>{opt}</button>
              </div>
            ))}
            {answers[current.id] !== undefined && (answers[current.id] === current.correctIndex ? <p style={{color:'#10b981'}}>Correct</p> : <p style={{color:'#ef4444'}}>Not correct</p>)}
          </div>
        )}
      </div>

      <div style={{marginTop:16}}>
        <button onClick={prev} disabled={index===0}>Back</button>
        <button onClick={next} disabled={index===modules.length-1}>Next</button>
      </div>

      {adminMode && <AdminPanel onAdd={addModule} />}

    </div>
  )
}

function AdminPanel({ onAdd }) {
  const [type, setType] = useState('text')
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [url, setUrl] = useState('')
  const [question, setQuestion] = useState('')
  const [options, setOptions] = useState('')
  const [correct, setCorrect] = useState(0)

  function handleAdd() {
    if (!title) return alert('Title required')
    const mod = { type, title }
    if (type === 'text') mod.content = content.split('\n').map(s => s.trim()).filter(Boolean)
    if (type === 'video') mod.url = url
    if (type === 'quiz') {
      mod.question = question
      mod.options = options.split('\n').map(s => s.trim()).filter(Boolean)
      mod.correctIndex = parseInt(correct || '0', 10)
    }
    onAdd(mod)
    setTitle(''); setContent(''); setUrl(''); setQuestion(''); setOptions(''); setCorrect(0)
  }

  return (
    <div className='admin-panel'>
      <h3>Admin — Add Module (demo only)</h3>
      <label>Type: <select value={type} onChange={e=>setType(e.target.value)}><option value='text'>Text</option><option value='video'>Video</option><option value='quiz'>Quiz</option></select></label>
      <br/>
      <label>Title: <input value={title} onChange={e=>setTitle(e.target.value)} /></label>
      <br/>
      {type==='text' && <label>Content (each line = step):<br/><textarea value={content} onChange={e=>setContent(e.target.value)} rows={4} cols={50}></textarea></label>}
      {type==='video' && <label>Embed URL (youtube embed link): <input value={url} onChange={e=>setUrl(e.target.value)} /></label>}
      {type==='quiz' && <div><label>Question: <input value={question} onChange={e=>setQuestion(e.target.value)} /></label><br/><label>Options (one per line):<br/><textarea value={options} onChange={e=>setOptions(e.target.value)} rows={4} cols={50}></textarea></label><br/><label>Correct option index (0-based): <input type='number' value={correct} onChange={e=>setCorrect(e.target.value)} /></label></div>}
      <br/>
      <button onClick={handleAdd}>Add Module</button>
      <p style={{marginTop:8,fontSize:13,color:'#6b7280'}}>Note: This demo stores modules in memory only (page refresh will reset).</p>
    </div>
  )
}
