export default function Home() {
  return (
    
<main>
  <div>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </div>
<header className="sticky top-0 z-50 bg-white shadow-sm">
  <nav className="flex items-center justify-between w-full px-6 md:px-20 py-4 max-w-7xl mx-auto">
    
    {/* Logo */}
    <div className="flex-shrink-0">
      <img 
        src="data:image/svg+xml;base64,PHN2ZyBhcmlhLWxhYmVsPSJBdGxhc3NpYW4gVHJlbGxvIiBoZWlnaHQ9IjM3LjUiIHJvbGU9ImltZyIgdmlld0JveD0iMCAwIDMxMiAxMDUiIHdpZHRoPSIxMTEuNDI4NTcxNDI4NTcxNDMiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIGNsYXNzPSJMb2dvLXNjLTFhbmZnY3ctMCBnZ3VPdGEiPjxsaW5lYXJHcmFkaWVudCBpZD0idHJlbGxvLWxvZ28tZ3JhZGllbnQtZGVmYXVsdE1KRnRDQ2dWaFhyVmw3djlIQTdFSF9tb2JpbGUiIHgxPSI0OS45OTIlIiB4Mj0iNDkuOTkyJSIgeTE9IjEwMCUiIHkyPSIuMDE2JSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMDA1MmNjIj48L3N0b3A+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMjY4NGZmIj48L3N0b3A+PC9saW5lYXJHcmFkaWVudD48cGF0aCBkPSJtNTUuMyA0MC42aC00Ny41Yy00LjEgMC03LjQgMy4zLTcuNCA3LjR2NDcuNmMwIDQuMSAzLjMgNy40IDcuNCA3LjRoNDcuNWM0LjEgMCA3LjQtMy4zIDcuNC03LjR2LTQ3LjZjMC00LjEtMy4zLTcuNC03LjQtNy40em0tMjguMSA0NC45YzAgMS40LTEuMSAyLjUtMi41IDIuNWgtMTAuNGMtMS40IDAtMi41LTEuMS0yLjUtMi41di0zMC45YzAtMS40IDEuMS0yLjUgMi41LTIuNWgxMC40YzEuNCAwIDIuNSAxLjEgMi41IDIuNXptMjQtMTQuMmMwIDEuNC0xLjEgMi41LTIuNCAyLjVoLTEwLjVjLTEuNCAwLTIuNS0xLjEtMi41LTIuNXYtMTYuN2MwLTEuNCAxLjEtMi41IDIuNS0yLjVoMTAuNGMxLjQgMCAyLjUgMS4xIDIuNSAyLjV6IiBmaWxsPSJ1cmwoI3RyZWxsby1sb2dvLWdyYWRpZW50LWRlZmF1bHRNSkZ0Q0NnVmhYclZsN3Y5SEE3RUhfbW9iaWxlKSI+PC9wYXRoPjxnIGZpbGw9IiMyNTM4NTgiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDg3IDQwKSI+PHBhdGggZD0ibTQyLjYgNS4ydjEyLjFoLTE0LjN2NDUuN2gtMTMuOHYtNDUuOGgtMTQuM3YtMTJ6Ij48L3BhdGg+PHBhdGggZD0ibTYwLjIgNjNoLTEyLjd2LTQ1aDEyLjd2OC42YzIuNC02LjEgNi4zLTkuNyAxMy4yLTkuMnYxMy4zYy05LS43LTEzLjIgMS41LTEzLjIgOC43eiI+PC9wYXRoPjxwYXRoIGQ9Im0xNDMgNjMuNGMtOC40IDAtMTMuNi00LTEzLjYtMTMuNXYtNDkuM2gxMi44djQ3LjVjMCAyLjcgMS44IDMuNyA0IDMuNy42IDAgMS4zIDAgMS45LS4xdjExLjFjLTEuNy40LTMuNC42LTUuMS42eiI+PC9wYXRoPjxwYXRoIGQ9Im0xNjkuOCA2My40Yy04LjQgMC0xMy42LTQtMTMuNi0xMy41di00OS4zaDEyLjh2NDcuNWMwIDIuNyAxLjggMy43IDQgMy43LjYgMCAxLjMgMCAxLjktLjF2MTEuMWMtMS43LjQtMy40LjYtNS4xLjZ6Ij48L3BhdGg+PHBhdGggZD0ibTE4MSA0MC41YzAtMTMuOSA4LTIzLjQgMjEuOC0yMy40czIxLjYgOS41IDIxLjYgMjMuNC03LjkgMjMuNi0yMS42IDIzLjYtMjEuOC05LjgtMjEuOC0yMy42em0xMi41IDBjMCA2LjggMi44IDEyLjEgOS4zIDEyLjFzOS4xLTUuNCA5LjEtMTIuMS0yLjgtMTItOS4xLTEyLTkuMyA1LjItOS4zIDEyeiI+PC9wYXRoPjxwYXRoIGQ9Im05MC42IDQ0LjZjMy42LjQgNy4yLjYgMTAuNy42IDkuOCAwIDE4LTIuNiAxOC0xMi4xIDAtOS4yLTguNS0xNi4xLTE4LjctMTYuMS0xMy43IDAtMjIuNSAxMC0yMi41IDIzLjggMCAxNC40IDcuNiAyMyAyNC43IDIzIDUuMS4xIDEwLjEtLjggMTQuOS0yLjZ2LTEwLjhjLTQuNCAxLjQtOS40IDIuOC0xNC40IDIuOC02LjguMS0xMS41LTIuMi0xMi43LTguNnptOS44LTE3LjdjMy42IDAgNi41IDIuNCA2LjUgNS44IDAgNC4zLTQuNiA1LjctOS44IDUuNy0yLjIgMC00LjUtLjItNi43LS41LjItMi4xLjgtNC4xIDEuOC02IDEuNi0zLjEgNC44LTUgOC4yLTV6Ij48L3BhdGg+PC9nPjxnIGZpbGw9IiMwMDUyY2MiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDk0KSI+PHBhdGggZD0ibTk4LjkgMTYuN2MwLTQtMi42LTUuOC03LjQtNy0zLS44LTMuNy0xLjQtMy43LTIuNCAwLTEuMiAxLjEtMS44IDMuMS0xLjggMi40LjEgNC44LjcgNyAxLjh2LTVjLTIuMS0xLTQuNS0xLjUtNi44LTEuNS01LjMgMC04LjIgMi41LTguMiA2LjYgMCAzLjkgMi42IDUuOSA3IDYuOSAzLjEuNyA0IDEuMiA0IDIuNSAwIDEtLjcgMS44LTMgMS44LTIuOC0uMS01LjYtLjktOC4xLTIuM3Y1LjNjMi41IDEuMiA1LjIgMS45IDggMS45IDUuNCAwIDguMS0yLjcgOC4xLTYuOHoiPjwvcGF0aD48cGF0aCBkPSJtMTU5LjMgMS4ydjIyaDQuN3YtMTYuOGwyIDQuNCA2LjYgMTIuM2g1Ljl2LTIyaC00Ljd2MTQuMmwtMS44LTQuMS01LjMtMTAuMWgtNy40eiI+PC9wYXRoPjxwYXRoIGQ9Im0xMjkuNiAxLjJoLTUuMXYyMmg1LjF6Ij48L3BhdGg+PHBhdGggZD0ibTQzLjIgMS4ydjIyaDEwLjVsMS42LTQuOGgtN3YtMTcuMnoiPjwvcGF0aD48cGF0aCBkPSJtMjIuNCAxLjJ2NC44aDUuN3YxNy4yaDUuMXYtMTcuMmg2LjF2LTQuOHoiPjwvcGF0aD48cGF0aCBkPSJtMTUgMS4yaC02LjdsLTcuNyAyMmg1LjlsMS4xLTMuN2MxLjMuNCAyLjcuNiA0LjEuNnMyLjgtLjIgNC4xLS42bDEuMSAzLjdoNS45em0tMy40IDE0LjNjLTEgMC0xLjktLjEtMi44LS40bDIuOC05LjYgMi44IDkuNmMtLjkuMy0xLjguNC0yLjguNHoiPjwvcGF0aD48cGF0aCBkPSJtNzEuNyAxLjJoLTYuN2wtNy43IDIyaDUuOWwxLjEtMy43YzEuMy40IDIuNy42IDQuMS42czIuOC0uMiA0LjEtLjZsMS4xIDMuN2g1Ljl6bS0zLjMgMTQuM2MtMSAwLTEuOS0uMS0yLjgtLjRsMi44LTkuNiAyLjggOS42Yy0uOS4zLTEuOS40LTIuOC40eiI+PC9wYXRoPjxwYXRoIGQ9Im0xNDggMS4yaC02LjdsLTcuNyAyMmg1LjlsMS4xLTMuN2MxLjMuNCAyLjcuNiA0LjEuNnMyLjgtLjIgNC4xLS42bDEuMSAzLjdoNS45em0tMy40IDE0LjNjLTEgMC0xLjktLjEtMi44LS40bDIuOC05LjYgMi44IDkuNmMtLjkuMy0xLjguNC0yLjguNHoiPjwvcGF0aD48cGF0aCBkPSJtMTE5LjIgMTYuN2MwLTQtMi42LTUuOC03LjQtNy0zLS44LTMuNy0xLjQtMy43LTIuNCAwLTEuMiAxLjEtMS44IDMtMS44IDIuNC4xIDQuOC43IDcgMS44di01Yy0yLjItMS00LjUtMS41LTYuOS0xLjUtNS4zIDAtOC4yIDIuNS04LjIgNi42IDAgMy45IDIuNiA1LjkgNyA2LjkgMy4xLjcgNCAxLjIgNCAyLjUgMCAxLS43IDEuOC0zIDEuOC0yLjgtLjEtNS42LS45LTguMS0yLjN2NS4zYzIuNSAxLjIgNS4yIDEuOSA4IDEuOSA1LjcgMCA4LjMtMi43IDguMy02Ljh6Ij48L3BhdGg+PC9nPjwvc3ZnPg==" 
        alt="Atlassian Trello"
        className="h-8 w-auto"
      />
    </div>
    
    {/* Navigation Links */}
    <ul className="hidden md:flex items-center gap-6 text-gray-600 font-medium">
      <li className="cursor-pointer hover:text-gray-900 transition duration-300 flex items-center gap-1">
        Features <i className="fa-solid fa-angle-down text-xs"></i>
      </li>
      <li className="cursor-pointer hover:text-gray-900 transition duration-300 flex items-center gap-1">
        Solutions <i className="fa-solid fa-angle-down text-xs"></i>
      </li>
      <li className="cursor-pointer hover:text-gray-900 transition duration-300 flex items-center gap-1">
        Plans <i className="fa-solid fa-angle-down text-xs"></i>
      </li>
      <li className="cursor-pointer hover:text-gray-900 transition duration-300 flex items-center gap-1">
        Pricing <i className="fa-solid fa-angle-down text-xs"></i>
      </li>
      <li className="cursor-pointer hover:text-gray-900 transition duration-300 flex items-center gap-1">
        Resources <i className="fa-solid fa-angle-down text-xs"></i>
      </li>
    </ul>
    
    {/* Right side - Login and Signup */}
    <div className="flex items-center gap-4">
      <a 
        href="#" 
        className="text-gray-700 hover:text-gray-900 font-medium transition duration-300 text-sm"
      >
        Log in
      </a>
      
      <button className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 text-sm whitespace-nowrap">
        Get Trello for free
      </button>
    </div>
    
  </nav>
</header>
<section className="bg-[#f4f5f7] py-16 px-6 md:px-20">
  <div className="max-w-6xl mx-auto">
    
    {/* Two Column Layout - Balanced spacing */}
    <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
      
      {/* LEFT COLUMN - Text Content */}
      <div className="w-full lg:w-1/2 text-center lg:text-left">
        
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          Trello Inbox
        </h1>
        
        {/* Subheading */}
        <p className="text-xl md:text-2xl text-gray-600 mb-6">
          Capture, organize, and conquer every to-do
        </p>
        
        {/* CTA Button */}
        <button className="bg-white hover:bg-blue-50 text-blue-600 font-semibold text-base px-6 py-3 rounded-lg border border-blue-600 transition-colors duration-300 mb-4">
          Try Inbox for free!
        </button>
        
        {/* Pricing Link */}
        <div>
          <a href="#" className="text-blue-600 hover:text-blue-800 underline underline-offset-2  inline-block">
            Learn more about Trello's plans and pricing
          </a>
        </div>
        
      </div>
      
      {/* RIGHT COLUMN - Image */}
      <div className="w-full">
        <img 
          src="https://images.ctfassets.net/rz1oowkt5gyp/15yelj0vFDnyOgwyWAZSup/bbdc0dfa821ff9056b2eae8a782c14bf/inbox-hero-updated.png?w=1080&fm=webp"
          alt="Trello Inbox interface"
          className="w-full h-auto rounded-lg "
        />
      </div>
      
    </div>
    
  </div>
</section>

<section className="bg-white py-20 px-6 md:px-20">
  <div className="max-w-5xl mx-auto text-center">
    
    {/* Heading */}
    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
      Capture anywhere, anytime
    </h1>
    
    {/* Description */}
    <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto mb-12">
      Say goodbye to lost to-dos and scattered ideas! Trello Inbox saves you from <br /> the chaos of emails, messages, and notes. Jot down thoughts as they come <br /> or effortlessly snatch snippets from your favorite tools—no need to organize <br /> them right away.
    </p>
    
    {/* Image below text */}
    <div className="flex justify-center">
      <img 
        src="https://images.ctfassets.net/rz1oowkt5gyp/76s8l9DR2ZxNhjevNpluXZ/cfb2b7555f019f09045ff08b05cf5a4d/inbox-subheader-updated.png?w=1080&fm=webp"
        alt="Trello Inbox interface showing tasks and organization"
        className="w-full max-w-4xl h-auto rounded-lg "
      />
    </div>
    
  </div>
</section>

<section className="bg-white py-20 px-6 md:px-20">
  <div className="max-w-6xl mx-auto">
    
    {/* Two Column Layout - Text on Left, Image on Right */}
    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
      
      {/* LEFT COLUMN - Text Content */}
      <div className="w-full lg:w-1/2">
        
        {/* Heading */}
        <h1 className="text-2xl md:text-3xl font-bold mb-6">
          Instant capture
        </h1>
        
        {/* Description */}
        <p className="text-l  leading-relaxed">
          No more missed opportunities! Capture tasks <br /> and ideas from emails and your favorite <br /> messaging apps—like Slack and Microsoft <br /> Teams—so nothing important slips away.
        </p>
        
      </div>
      
      {/* RIGHT COLUMN - Image (aligned to top) */}
      <div className="w-full lg:w-1/1/2">
        <img 
          src="https://images.ctfassets.net/rz1oowkt5gyp/3bcHZVmKoRsaSDFZKJwXDw/77413476c30fe9e370b31735ab8acc21/inbox-email.png?w=1614&fm=webp"
          alt="Trello email inbox showing hotel booking confirmation"
          className="w-full h-auto rounded-lg "
        />
      </div>
      
    </div>
    
  </div>
</section>

<section className="bg-white py-20 px-6 md:px-20">
  <div className="max-w-6xl mx-auto">
    
    {/* Two Column Layout - Image on Left, Text on Right */}
    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
      
      {/* LEFT COLUMN - Image */}
      <div className="w-full lg:w-1/2">
        <img 
          src="https://images.ctfassets.net/rz1oowkt5gyp/5DRtL3KwxCfXwlkz5KOktV/9ccca794c97e1667b267ef9b23559876/inbox-to-board.png?w=1080&fm=webp"
          alt="Trello Inbox to Board interface showing tasks being organized"
          className="w-full h-auto rounded-lg"
        />
      </div>
      
      {/* RIGHT COLUMN - Text Content */}
      <div className="w-full lg:w-1/2">
        
        {/* Heading */}
        <h1 className="text-xl md:text-3xl font-bold mb-6">
          Seamless organization
        </h1>
        
        {/* Description */}
        <p className="text-lg leading-relaxed">
          Ready to tidy up? Simply drag and drop your captured <br /> items into the right boards, making organization a <br /> breeze.
        </p>
        
      </div>
      
    </div>
    
  </div>
</section>
<section className="bg-white py-20 px-6 md:px-20">
  <div className="max-w-6xl mx-auto">
    
    {/* Two Column Layout - Text on Left, Image on Right */}
    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
      
      {/* LEFT COLUMN - Text Content */}
      <div className="w-full lg:w-1/2">
        
        {/* Heading */}
        <h1 className="text-xl md:text-3xl font-bold  mb-6">
          Intuitive organization
        </h1>
        
        {/* Description */}
        <p className="text-lg leading-relaxed">
          Got quick to-dos? Mark them "Done" straight from the <br /> Inbox and keep your momentum going!
        </p>
        
      </div>
      
      {/* RIGHT COLUMN - Image */}
      <div className="w-full lg:w-1/2">
        <img 
          src="https://images.ctfassets.net/rz1oowkt5gyp/409sOWzv1tfbFOOHEyjIzs/4d40324069846676dacf868fe3b373e0/inbox-donestate.png?w=1614&fm=webp"
          alt="Trello Inbox interface showing tasks with checkboxes and due dates"
          className="w-full h-auto rounded-lg "
        />
      </div>
      
    </div>
    
  </div>
</section>
<section className="bg-[#0065ff] py-16 px-4 md:px-18">
  <div className="max-w-5xl mx-auto text-center">
    
    {/* Heading */}
    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
      Join the Trello Inbox revolution!
    </h1>
    
    {/* Description */}
    <p className="text-base md:text-lg text-white leading-relaxed mb-8">
      We're thrilled to bring you Trello Inbox, and we want your input to make it even better! Try it out, share your feedback, <br />and help us innovate the future of to-do list management.
    </p>
    
    {/* CTA Button */}
    <button className="bg-white hover:bg-gray-100 text-[#0065ff] font-semibold text-base px-6 py-3 rounded-lg transition-colors duration-300">
      Get started
    </button>
    
  </div>
</section>
<div className="bg-[#172b4d]">
  <footer className="bg-[#172b4d] text-white py-10 px-6 md:px-20 max-w-7xl mx-auto">
  
  {/* All content in one flex row with smaller gaps */}
  <div className="flex flex-wrap items-start gap-2 ">
    
    {/* Logo Section */}
    <div className="flex-1 min-w-[120px]">
      <img 
        src="data:image/svg+xml;base64,PHN2ZyBhcmlhLWxhYmVsPSJBdGxhc3NpYW4gVHJlbGxvIiBmaWxsPSIjZmZmZmZmIiBoZWlnaHQ9IjEwNSIgcm9sZT0iaW1nIiB2aWV3Qm94PSIwIDAgMzEyIDEwNSIgd2lkdGg9IjMxMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgY2xhc3M9IkxvZ28tc2MtMWFuZ2djdy0wIGdndU90YSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJ0cmVsbG8tbG9nby1ncmFkaWVudC13aGl0ZSIgeDE9IjQ5Ljk5MiUiIHgyPSI0OS45OTIlIiB5MT0iMTAwJSIgeTI9Ii4wMTYlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmZmZmZmIiBzdG9wLW9wYWNpdHk9Ii41Ij48L3N0b3A+PHN0b3Agb2Zmc2V0PSIxNSUiIHN0b3AtY29sb3I9IiNmZmZmZmYiIHN0b3Atb3BhY2l0eT0iLjY1Ij48L3N0b3A+PHN0b3Agb2Zmc2V0PSIzMCUiIHN0b3AtY29sb3I9IiNmZmZmZmYiIHN0b3Atb3BhY2l0eT0iLjc4Ij48L3N0b3A+PHN0b3Agb2Zmc2V0PSI0NiUiIHN0b3AtY29sb3I9IiNmZmZmZmYiIHN0b3Atb3BhY2l0eT0iLjg4Ij48L3N0b3A+PHN0b3Agb2Zmc2V0PSI2MiUiIHN0b3AtY29sb3I9IiNmZmZmZmYiIHN0b3Atb3BhY2l0eT0iLjk1Ij48L3N0b3A+PHN0b3Agb2Zmc2V0PSI4MCUiIHN0b3AtY29sb3I9IiNmZmZmZmYiIHN0b3Atb3BhY2l0eT0iLjk5Ij48L3N0b3A+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZmZmZmZmIj48L3N0b3A+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZD0iTTQyLjYgNS4yIDQyLjYgMTcuMyAyOC4zIDE3LjMgMjguMyA2MyAxNC41IDYzIDE0LjUgMTcuMi4yIDE3LjIuMiA1LjJ6IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4NyA0MCkiPjwvcGF0aD48cGF0aCBkPSJNNjAuMiw2MyBMNDcuNSw2MyBMNDcuNSwxOCBMNjAuMiwxOCBMNjAuMiwyNi42IEM2Mi42LDIwLjUgNjYuNSwxNi45IDczLjQsMTcuNCBMNzMuNCwzMC43IEM2NC40LDMwIDYwLjIsMzIuMiA2MC4yLDM5LjQgTDYwLjIsNjMgWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoODcgNDApIj48L3BhdGg+PHBhdGggZD0iTTE0Myw2My40IEMxMzQuNiw2My40IDEyOS40LDU5LjQgMTI5LjQsNDkuOSBMMTI5LjQsMC42IEwxNDIuMiwwLjYgTDE0Mi4yLDQ4LjEgQzE0Mi4yLDUwLjggMTQ0LDUxLjggMTQ2LjIsNTEuOCBDMTQ2LjgsNTEuOCAxNDcuNSw1MS44IDE0OC4xLDUxLjcgTDE0OC4xLDYyLjggQzE0Ni40LDYzLjIgMTQ0LjcsNjMuNCAxNDMsNjMuNCBMMTQzLDYzLjQgWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoODcgNDApIj48L3BhdGg+PHBhdGggZD0iTTE2OS44LDYzLjQgQzE2MS40LDYzLjQgMTU2LjIsNTkuNCAxNTYuMiw0OS45IEwxNTYuMiwwLjYgTDE2OSwwLjYgTDE2OSw0OC4xIEMxNjksNTAuOCAxNzAuOCw1MS44IDE3Myw1MS44IEMxNzMuNiw1MS44IDE3NC4zLDUxLjggMTc0LjksNTEuNyBMMTc0LjksNjIuOCBDMTczLjIsNjMuMiAxNzEuNSw2My40IDE2OS44LDYzLjQgTDE2OS44LDYzLjQgWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoODcgNDApIj48L3BhdGg+PHBhdGggZD0iTTE4MSw0MC41IEMxODEsMjYuNiAxODksMTcuMSAyMDIuOCwxNy4xIEMyMTYuNiwxNy4xIDIyNC40LDI2LjYgMjI0LjQsNDAuNSBDMjI0LjQsNTQuNCAyMTYuNSw2NC4xIDIwMi44LDY0LjEgQzE4OS4xLDY0LjEgMTgxLDU0LjMgMTgxLDQwLjUgWiBNMTkzLjUsNDAuNSBDMTkzLjUsNDcuMyAxOTYuMyw1Mi42IDIwMi44LDUyLjYgQzIwOS4zLDUyLjYgMjExLjksNDcuMiAyMTEuOSw0MC41IEMyMTEuOSwzMy44IDIwOS4xLDI4LjUgMjAyLjgsMjguNSBDMTk2LjUsMjguNSAxOTMuNSwzMy43IDE5My41LDQwLjUgWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoODcgNDApIj48L3BhdGg+PHBhdGggZD0iTTkwLjYsNDQuNiBDOTQuMiw0NSA5Ny44LDQ1LjIgMTAxLjMsNDUuMiBDMTExLjEsNDUuMiAxMTkuMyw0Mi42IDExOS4zLDMzLjEgQzExOS4zLDIzLjkgMTEwLjgsMTcgMTAwLjYsMTcgQzg2LjksMTcgNzguMSwyNyA3OC4xLDQwLjggQzc4LjEsNTUuMiA4NS43LDYzLjggMTAyLjgsNjMuOCBDMTA3LjksNjMuOSAxMTIuOSw2MyAxMTcuNyw2MS4yIEwxMTcuNyw1MC40IEMxMTMuMyw1MS44IDEwOC4zLDUzLjIgMTAzLjMsNTMuMiBDOTYuNSw1My4zIDkxLjgsNTEgOTAuNiw0NC42IEw5MC42LDQ0LjYgWiBNMTAwLjQsMjYuOSBDMTA0LDI2LjkgMTA2LjksMjkuMyAxMDYuOSwzMi43IEMxMDYuOSwzNyAxMDIuMywzOC40IDk3LjEsMzguNCBDOTQuOSwzOC40IDkyLjYsMzguMiA5MC40LDM3LjkgQzkwLjYsMzUuOCA5MS4yLDMzLjggOTIuMiwzMS45IEM5My44LDI4LjggOTcsMjYuOSAxMDAuNCwyNi45IFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDg3IDQwKSI+PC9wYXRoPjxwYXRoIGZpbGw9InVybCgjdHJlbGxvLWxvZ28tZ3JhZGllbnQtd2hpdGUpIiBkPSJNNTUuMyw0MC42IEw3LjgsNDAuNiBDMy43LDQwLjYgMC40LDQzLjkgMC40LDQ4IEwwLjQsOTUuNiBDMC40LDk5LjcgMy43LDEwMyA3LjgsMTAzIEw1NS4zLDEwMyBDNTkuNCwxMDMgNjIuNyw5OS43IDYyLjcsOTUuNiBMNjIuNyw0OCBDNjIuNyw0My45IDU5LjQsNDAuNiA1NS4zLDQwLjYgWiBNMjcuMiw4NS41IEMyNy4yLDg2LjkgMjYuMSw4OCAyNC43LDg4IEwxNC4zLDg4IEMxMi45LDg4IDExLjgsODYuOSAxMS44LDg1LjUgTDExLjgsNTQuNiBDMTEuOCw1My4yIDEyLjksNTIuMSAxNC4zLDUyLjEgTDI0LjcsNTIuMSBDMjYuMSw1Mi4xIDI3LjIsNTMuMiAyNy4yLDU0LjYgTDI3LjIsODUuNSBaIE01MS4yLDcxLjMgQzUxLjIsNzIuNyA1MC4xLDczLjggNDguOCw3My44IEwzOC4zLDczLjggQzM2LjksNzMuOCAzNS44LDcyLjcgMzUuOCw3MS4zIEwzNS44LDU0LjYgQzM1LjgsNTMuMiAzNi45LDUyLjEgMzguMyw1Mi4xIEw0OC43LDUyLjEgQzUwLjEsNTIuMSA1MS4yLDUzLjIgNTEuMiw1NC42IEw1MS4yLDcxLjMgWiI+PC9wYXRoPjxnIG9wYWNpdHk9Ii43Ij48cGF0aCBkPSJNOTguOSwxNi43IEM5OC45LDEyLjcgOTYuMywxMC45IDkxLjUsOS43IEM4OC41LDguOSA4Ny44LDguMyA4Ny44LDcuMyBDODcuOCw2LjEgODguOSw1LjUgOTAuOSw1LjUgQzkzLjMsNS42IDk1LjcsNi4yIDk3LjksNy4zIEw5Ny45LDIuMyBDOTUuOCwxLjMgOTMuNCwwLjggOTEuMSwwLjggQzg1LjgsMC44IDgyLjksMy4zIDgyLjksNy40IEM4Mi45LDExLjMgODUuNSwxMy4zIDg5LjksMTQuMyBDOTMsMTUgOTMuOSwxNS41IDkzLjksMTYuOCBDOTMuOSwxNy44IDkzLjIsMTguNiA5MC45LDE4LjYgQzg4LjEsMTguNSA4NS4zLDE3LjcgODIuOCwxNi4zIEw4Mi44LDIxLjYgQzg1LjMsMjIuOCA4OCwyMy41IDkwLjgsMjMuNSBDOTYuMiwyMy41IDk4LjksMjAuOCA5OC45LDE2LjcgTDk4LjksMTYuNyBaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5NCkiPjwvcGF0aD48cGF0aCBkPSJNMTU5LjMgMS4yIDE1OS4zIDIzLjIgMTY0IDIzLjIgMTY0IDYuNCAxNjYgMTAuOCAxNzIuNiAyMy4xIDE3OC41IDIzLjEgMTc4LjUgMS4xIDE3My44IDEuMSAxNzMuOCAxNS4zIDE3MiAxMS4yIDE2Ni43IDEuMSAxNTkuMyAxLjF6IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5NCkiPjwvcGF0aD48cGF0aCBkPSJNMTI5LjYgMS4yIDEyNC41IDEuMiAxMjQuNSAyMy4yIDEyOS42IDIzLjJ6IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5NCkiPjwvcGF0aD48cGF0aCBkPSJNNDMuMiAxLjIgNDMuMiAyMy4yIDUzLjcgMjMuMiA1NS4zIDE4LjQgNDguMyAxOC40IDQ4LjMgMS4yeiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOTQpIj48L3BhdGg+PHBhdGggZD0iTTIyLjQgMS4yIDIyLjQgNiAyOC4xIDYgMjguMSAyMy4yIDMzLjIgMjMuMiAzMy4yIDYgMzkuMyA2IDM5LjMgMS4yeiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOTQpIj48L3BhdGg+PHBhdGggZD0iTTE1LDEuMiBMOC4zLDEuMiBMMC42LDIzLjIgTDYuNSwyMy4yIEw3LjYsMTkuNSBDOC45LDE5LjkgMTAuMywyMC4xIDExLjcsMjAuMSBDMTMuMSwyMC4xIDE0LjUsMTkuOSAxNS44LDE5LjUgTDE2LjksMjMuMiBMMjIuOCwyMy4yIEwxNSwxLjIgWiBNMTEuNiwxNS41IEMxMC42LDE1LjUgOS43LDE1LjQgOC44LDE1LjEgTDExLjYsNS41IEwxNC40LDE1LjEgQzEzLjUsMTUuNCAxMi42LDE1LjUgMTEuNiwxNS41IFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDk0KSI+PC9wYXRoPjxwYXRoIGQ9Ik03MS43LDEuMiBMNjUsMS4yIEw1Ny4zLDIzLjIgTDYzLjIsMjMuMiBMNjQuMywxOS41IEM2NS42LDE5LjkgNjcsMjAuMSA2OC40LDIwLjEgQzY5LjgsMjAuMSA3MS4yLDE5LjkgNzIuNSwxOS41IEw3My42LDIzLjIgTDc5LjUsMjMuMiBMNzEuNywxLjIgWiBNNjguNCwxNS41IEM2Ny40LDE1LjUgNjYuNSwxNS40IDY1LjYsMTUuMSBMNjguNCw1LjUgTDcxLjIsMTUuMSBDNzAuMywxNS40IDY5LjMsMTUuNSA2OC40LDE1LjUgWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOTQpIj48L3BhdGg+PHBhdGggZD0iTTE0OCwxLjIgTDE0MS4zLDEuMiBMMTMzLjYsMjMuMiBMMTM5LjUsMjMuMiBMMTQwLjYsMTkuNSBDMTQxLjksMTkuOSAxNDMuMywyMC4xIDE0NC43LDIwLjEgQzE0Ni4xLDIwLjEgMTQ3LjUsMTkuOSAxNDguOCwxOS41IEwxNDkuOSwyMy4yIEwxNTUuOCwyMy4yIEwxNDgsMS4yIFogTTE0NC42LDE1LjUgQzE0My42LDE1LjUgMTQyLjcsMTUuNCAxNDEuOCwxNS4xIEwxNDQuNiw1LjUgTDE0Ny40LDE1LjEgQzE0Ni41LDE1LjQgMTQ1LjYsMTUuNSA xNDQuNiwxNS41IFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDk0KSI+PC9wYXRoPjxwYXRoIGQ9Ik0xMTkuMiwxNi43IEMxMTkuMiwxMi43IDExNi42LDEwLjkgMTExLjgsOS43IEMxMDguOCw4LjkgMTA4LjEsOC4zIDEwOC4xLDcuMyBDMTA4LjEsNi4xIDEwOS4yLDUuNSAxMTEuMSw1LjUgQzExMy41LDUuNiAxMTUuOSw2LjIgMTE4LjEsNy4zIEwxMTguMSwyLjMgQzExNS45LDEuMyAxMTMuNiwwLjggMTExLjIsMC44IEMxMDUuOSwwLjggMTAzLDMuMyAxMDMsNy40IEMxMDMsMTEuMyAxMDUuNiwxMy4zIDExMCwxNC4zIEMxMTMuMSwxNSAxMTQsMTUuNSAxMTQsMTYuOCBDMTE0LDE3LjggMTEzLjMsMTguNiAxMTEsMTguNiBDMTA4LjIsMTguNSAxMDUuNCwxNy43IDEwMi45LDE2LjMgTDEwMi45LDIxLjYgQzEwNS40LDIyLjggMTA4LjEsMjMuNSAxMTAuOSwyMy41IEMxMTYuNiwyMy41IDExOS4yLDIwLjggMTE5LjIsMTYuNyBMMTE5LjIsMTYuNyBaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5NCkiPjwvcGF0aD48L2c+PC9zdmc+" 
        alt="Atlassian Trello"
        className="w-20 md:w-24 mb-1"
      />
      <a 
        href="#" 
        className="text-white hover:text-blue-300 transition-colors duration-300 font-medium text-[15px] flex items-center gap-1 group mt-0.5"
      >
        Log In 
        <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
      </a>
    </div>
    
    {/* About Trello */}
    <div className="group cursor-pointer flex-1 min-w-[100px]">
      <h3 className="font-medium text-[15px] mb-0.5 group-hover:text-blue-300 transition-colors duration-300  tracking-wider">
        About Trello
      </h3>
      <p className="text-gray-300 text-[12px] leading-relaxed group-hover:text-white transition-colors duration-300">
        What's behind the boards.
      </p>
      <div className="w-0 group-hover:w-4 h-0.5 bg-blue-400 mt-0.5 transition-all duration-300"></div>
    </div>
    
    {/* Jobs */}
    <div className="group cursor-pointer flex-1 min-w-[100px]">
      <h3 className="font-medium text-[15px] mb-0.5 group-hover:text-blue-300 transition-colors duration-300 tracking-wider">
        Jobs
      </h3>
      <p className="text-gray-300 text-[12px] leading-relaxed group-hover:text-white transition-colors duration-300">
        Learn about open roles on the <br /> Trello team.
      </p>
      <div className="w-0 group-hover:w-4 h-0.5 bg-blue-400 mt-0.5 transition-all duration-300"></div>
    </div>
    
    {/* Apps */}
    <div className="group cursor-pointer flex-1 min-w-[100px]">
      <h3 className="font-medium text-[15px] mb-0.5 group-hover:text-blue-300 transition-colors duration-300  tracking-wider">
        Apps
      </h3>
      <p className="text-gray-300 text-[12px] leading-relaxed group-hover:text-white transition-colors duration-300">
        Download the Trello App for your <br />Desktop or Mobile devices
      </p>
      <div className="w-0 group-hover:w-4 h-0.5 bg-blue-400 mt-0.5 transition-all duration-300"></div>
    </div>
    
    {/* Contact Us */}
    <div className="group cursor-pointer flex-1 min-w-[100px]">
      <h3 className="font-medium text-[15px] mb-0.5 group-hover:text-blue-300 transition-colors duration-300  tracking-wider">
        Contact Us
      </h3>
      <p className="text-gray-300 text-[12px] leading-relaxed group-hover:text-white transition-colors duration-300">
        Need anything? Get in touch and we can help.
      </p>
      <div className="w-0 group-hover:w-4 h-0.5 bg-blue-400 mt-0.5 transition-all duration-300"></div>
    </div>
    
  </div>
  
  
</footer>
</div>
</main>
  );
}
