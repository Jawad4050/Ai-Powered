"use client"
import React, { useState } from 'react'
import TopNav from '../../../components/TopNav'
import SideBar from '../../../components/SideBar'
import Content from '../../../components/Content'

const Dashboard = () => {
  const [selectedRoles, setSelectedRoles] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('')
  const [activeTab, setActiveTab] = useState('Todo') // <-- NEW

  return (
    <div className='w-full lg:h-screen lg:overflow-hidden flex flex-col'>
      <TopNav />
      <div className='bg-[#F8F4FF] px-[22px] py-[27px] flex gap-[34px] overflow-hidden w-full h-full'>
        <SideBar selectedRoles={selectedRoles} setSelectedRoles={setSelectedRoles} />
        <Content
          selectedRoles={selectedRoles}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </div>
    </div>
  )
}

export default Dashboard
