import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'
import Auth from './components/Auth'
import Topbar from './components/Topbar'
import Tabs from './components/Tabs'
import Books from './pages/Books'
import Members from './pages/Members'
import Borrowings from './pages/Borrowings'
import Returns from './pages/Returns'
import Report from './pages/Report'

const API = axios.create({
  baseURL: 'http://localhost:4000',
  headers: { 'Content-Type': 'application/json' }
})

export default function App() {
  const [user, setUser] = useState(null)
  const [activeSection, setActiveSection] = useState('books')
  const [loginData, setLoginData] = useState({ username: '', password: '' })
  const [registerMode, setRegisterMode] = useState(false)
  const [message, setMessage] = useState('')

  const [books, setBooks] = useState([])
  const [members, setMembers] = useState([])
  const [borrowings, setBorrowings] = useState([])
  const [returnsList, setReturnsList] = useState([])
  const [reportRows, setReportRows] = useState([])
  const [reportDate, setReportDate] = useState(new Date().toISOString().slice(0, 10))

  const [bookForm, setBookForm] = useState({ title: '', author: '', publisher: '', category: '', quantity: 1 })
  const [memberForm, setMemberForm] = useState({ firstname: '', lastname: '', contactnumber: '', email: '', membershipdate: new Date().toISOString().slice(0, 10) })
  const [borrowingForm, setBorrowingForm] = useState({ memberid: '', bookid: '', borrowdate: new Date().toISOString().slice(0, 10), duedate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10) })
  const [returnForm, setReturnForm] = useState({ borrowingid: '', returndate: new Date().toISOString().slice(0, 10), fine: 0 })
  const [editBookId, setEditBookId] = useState(null)
  const [editMemberId, setEditMemberId] = useState(null)
  const [editBorrowingId, setEditBorrowingId] = useState(null)

  useEffect(() => {
    if (user) {
      loadAllData()
      loadDailyReport()
    }
  }, [user])

  useEffect(() => {
    if (user) {
      loadDailyReport()
    }
  }, [reportDate])

  const setStatusMessage = (text) => {
    setMessage(text)
    setTimeout(() => setMessage(''), 5000)
  }

  const loadAllData = async () => {
    await Promise.all([loadBooks(), loadMembers(), loadBorrowings(), loadReturns()])
  }

  const loadBooks = async () => {
    try {
      const res = await API.get('/books')
      setBooks(res.data)
    } catch (err) {
      setStatusMessage('Unable to load books.')
    }
  }

  const loadMembers = async () => {
    try {
      const res = await API.get('/members')
      setMembers(res.data)
    } catch (err) {
      setStatusMessage('Unable to load members.')
    }
  }

  const loadBorrowings = async () => {
    try {
      const res = await API.get('/borrowings')
      setBorrowings(res.data)
    } catch (err) {
      setStatusMessage('Unable to load borrowings.')
    }
  }

  const loadReturns = async () => {
    try {
      const res = await API.get('/returns')
      setReturnsList(res.data)
    } catch (err) {
      setStatusMessage('Unable to load returns.')
    }
  }

  const loadDailyReport = async () => {
    try {
      const res = await API.get(`/reports/borrowings/daily?date=${reportDate}`)
      setReportRows(res.data)
    } catch (err) {
      setStatusMessage('Unable to load daily report.')
    }
  }

  const handleLoginSubmit = async (event) => {
    event.preventDefault()
    try {
      if (registerMode) {
        await API.post('/users/register', loginData)
        setStatusMessage('Account created. You can now log in.')
        setRegisterMode(false)
      } else {
        const res = await API.post('/users/login', loginData)
        setUser(res.data.user)
        setStatusMessage(`Welcome, ${res.data.user.username}`)
      }
      setLoginData({ username: '', password: '' })
    } catch (err) {
      setStatusMessage(err.response?.data?.error || 'Login failed.')
    }
  }

  const handleLogout = async () => {
    await API.post('/users/logout')
    setUser(null)
    setActiveSection('books')
    setMessage('Logged out.')
  }

  const handleBookSubmit = async (event) => {
    event.preventDefault()
    try {
      if (editBookId) {
        await API.put(`/books/${editBookId}`, bookForm)
        setStatusMessage('Book updated successfully.')
      } else {
        await API.post('/books', bookForm)
        setStatusMessage('Book added successfully.')
      }
      setBookForm({ title: '', author: '', publisher: '', category: '', quantity: 1 })
      setEditBookId(null)
      loadBooks()
    } catch (err) {
      setStatusMessage(err.response?.data?.error || 'Book save failed.')
    }
  }

  const handleMemberSubmit = async (event) => {
    event.preventDefault()
    try {
      if (editMemberId) {
        await API.put(`/members/${editMemberId}`, memberForm)
        setStatusMessage('Member updated successfully.')
      } else {
        await API.post('/members', memberForm)
        setStatusMessage('Member added successfully.')
      }
      setMemberForm({ firstname: '', lastname: '', contactnumber: '', email: '', membershipdate: new Date().toISOString().slice(0, 10) })
      setEditMemberId(null)
      loadMembers()
    } catch (err) {
      setStatusMessage(err.response?.data?.error || 'Member save failed.')
    }
  }

  const handleBorrowingSubmit = async (event) => {
    event.preventDefault()
    try {
      if (editBorrowingId) {
        await API.put(`/borrowings/${editBorrowingId}`, borrowingForm)
        setStatusMessage('Borrowing record updated successfully.')
      } else {
        await API.post('/borrowings', borrowingForm)
        setStatusMessage('Borrowing record added successfully.')
      }
      setBorrowingForm({ memberid: '', bookid: '', borrowdate: new Date().toISOString().slice(0, 10), duedate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10) })
      setEditBorrowingId(null)
      loadBorrowings()
    } catch (err) {
      setStatusMessage(err.response?.data?.error || 'Borrowing save failed.')
    }
  }

  const handleReturnSubmit = async (event) => {
    event.preventDefault()
    try {
      await API.post('/returns', returnForm)
      setStatusMessage('Return recorded successfully.')
      setReturnForm({ borrowingid: '', returndate: new Date().toISOString().slice(0, 10), fine: 0 })
      loadBorrowings()
      loadReturns()
    } catch (err) {
      setStatusMessage(err.response?.data?.error || 'Return save failed.')
    }
  }

  const handleEditBook = (book) => {
    setEditBookId(book.bookid)
    setBookForm({ title: book.title, author: book.author, publisher: book.publisher, category: book.category, quantity: book.quantity })
    setActiveSection('books')
  }

  const handleEditMember = (member) => {
    setEditMemberId(member.memberid)
    setMemberForm({ firstname: member.firstname, lastname: member.lastname, contactnumber: member.contactnumber, email: member.email, membershipdate: member.membershipdate })
    setActiveSection('members')
  }

  const handleEditBorrowing = (borrowing) => {
    setEditBorrowingId(borrowing.borrowingid)
    setBorrowingForm({ memberid: borrowing.memberid, bookid: borrowing.bookid, borrowdate: borrowing.borrowdate, duedate: borrowing.duedate })
    setActiveSection('borrowings')
  }

  const handleDelete = async (path) => {
    try {
      await API.delete(path)
      setStatusMessage('Record deleted successfully.')
      loadAllData()
    } catch (err) {
      setStatusMessage(err.response?.data?.error || 'Delete failed.')
    }
  }

  if (!user) {
    return <Auth loginData={loginData} setLoginData={setLoginData} handleLoginSubmit={handleLoginSubmit} registerMode={registerMode} setRegisterMode={setRegisterMode} message={message} />
  }

  return (
    <div className="app-shell">
      <Topbar user={user} handleLogout={handleLogout} />
      <Tabs activeSection={activeSection} setActiveSection={setActiveSection} />
      {message && <div className="message">{message}</div>}
      <main>
        {activeSection === 'books' && (
          <Books books={books} bookForm={bookForm} setBookForm={setBookForm} handleBookSubmit={handleBookSubmit} editBookId={editBookId} setEditBookId={setEditBookId} handleEditBook={handleEditBook} handleDelete={handleDelete} />
        )}

        {activeSection === 'members' && (
          <Members members={members} memberForm={memberForm} setMemberForm={setMemberForm} handleMemberSubmit={handleMemberSubmit} editMemberId={editMemberId} setEditMemberId={setEditMemberId} handleEditMember={handleEditMember} handleDelete={handleDelete} />
        )}

        {activeSection === 'borrowings' && (
          <Borrowings books={books} members={members} borrowings={borrowings} borrowingForm={borrowingForm} setBorrowingForm={setBorrowingForm} handleBorrowingSubmit={handleBorrowingSubmit} editBorrowingId={editBorrowingId} setEditBorrowingId={setEditBorrowingId} handleEditBorrowing={handleEditBorrowing} handleDelete={handleDelete} />
        )}

        {activeSection === 'returns' && (
          <Returns borrowings={borrowings} returnsList={returnsList} returnForm={returnForm} setReturnForm={setReturnForm} handleReturnSubmit={handleReturnSubmit} />
        )}

        {activeSection === 'report' && (
          <Report reportDate={reportDate} setReportDate={setReportDate} loadDailyReport={loadDailyReport} reportRows={reportRows} />
        )}
      </main>
    </div>
  )
}
