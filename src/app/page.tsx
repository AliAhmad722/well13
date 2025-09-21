export default function Page() {
  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif", textAlign: "center" }}>
      <h1 style={{ color: "#2563eb" }}>🚗 My Car Website</h1>
      <img 
        src="https://via.placeholder.com/400x200?text=Car+Image" 
        alt="Car Example" 
        style={{ margin: "20px auto", borderRadius: "8px" }}
      />
      <p style={{ fontSize: "16px", color: "#374151" }}>
        Welcome to my simple car website.  
        Here you will find information about different cars, their models, and future car technology.
      </p>

      <h2 style={{ marginTop: "20px", color: "#16a34a" }}>Popular Cars</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>🚙 Toyota Corolla</li>
        <li>🏎 Tesla Model S</li>
        <li>🚘 Honda Civic</li>
        <li>🚗 BMW i8</li>
      </ul>

      <footer style={{ marginTop: "30px", fontSize: "14px", color: "#6b7280" }}>
        © {new Date().getFullYear()} My Car Website
      </footer>
    </main>
  )
}
