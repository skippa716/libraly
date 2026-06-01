import React from 'react'

export default function Members({ members, memberForm, setMemberForm, handleMemberSubmit, editMemberId, setEditMemberId, handleEditMember, handleDelete }) {
  return (
    <section className="grid-layout">
      <div className="panel">
        <h2>Members</h2>
        <form onSubmit={handleMemberSubmit} className="form-grid">
          <label>
            First name
            <input value={memberForm.firstname} onChange={(e) => setMemberForm({ ...memberForm, firstname: e.target.value })} required />
          </label>
          <label>
            Last name
            <input value={memberForm.lastname} onChange={(e) => setMemberForm({ ...memberForm, lastname: e.target.value })} required />
          </label>
          <label>
            Contact number
            <input value={memberForm.contactnumber} onChange={(e) => setMemberForm({ ...memberForm, contactnumber: e.target.value })} required />
          </label>
          <label>
            Email
            <input type="email" value={memberForm.email} onChange={(e) => setMemberForm({ ...memberForm, email: e.target.value })} required />
          </label>
          <label>
            Membership date
            <input type="date" value={memberForm.membershipdate} onChange={(e) => setMemberForm({ ...memberForm, membershipdate: e.target.value })} required />
          </label>
          <div className="button-row">
            <button type="submit" className="primary">{editMemberId ? 'Update Member' : 'Add Member'}</button>
            {editMemberId && <button type="button" className="secondary" onClick={() => { setEditMemberId(null); setMemberForm({ firstname: '', lastname: '', contactnumber: '', email: '', membershipdate: new Date().toISOString().slice(0, 10) }) }}>Cancel</button>}
          </div>
        </form>
      </div>
      <div className="panel table-panel">
        <h2>Member List</h2>
        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Contact</th><th>Email</th><th>Joined</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.memberid}>
                <td>{member.memberid}</td>
                <td>{member.firstname} {member.lastname}</td>
                <td>{member.contactnumber}</td>
                <td>{member.email}</td>
                <td>{member.membershipdate}</td>
                <td className="actions">
                  <button onClick={() => handleEditMember(member)}>Edit</button>
                  <button onClick={() => handleDelete(`/members/${member.memberid}`)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
