import './Header.css'
import globe from './assets/globe.jpg';
import montessori from './assets/montessori.webp';

function Header() {


  return (

    <div>


      

      <nav className="navbar bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand d-flex align-items-center" href="#">
            <img
              src={globe}
              alt="Logo"
              width="45"
              height="30"
              className="me-2"
            />
            Montessori per te gjithe !
          </a>

          <form className="d-flex" role="search">
            <input className="form-control me-2" type="search" placeholder="Search" />
            <button className="btn btn-outline-success" type="submit">Search</button>
          </form>
        </div>
      </nav>
      <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Programi Montessori!</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarText">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">🌱 1. Mësim i përqendruar te fëmija!</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">🧠 2. Mësim praktik!</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">❤️ 3. Pavarësi dhe Respekt!
          </a>
        </li>
      </ul>
      <span class="navbar-text">
        Per me shume info na kontaktoni (ne fund te website)!
      </span>
    </div>
  </div>
</nav>
      <div className='grid-container' >
      <div className='square-box'>
      <h1>Miresevini te Blogu yne!</h1>
      <p>Edukimi Montessori është një metodë mësimdhënieje e zhvilluar nga Dr. Maria Montessori në fillim të viteve 1900. Ajo përqendrohet në të nxënit e udhëhequr nga fëmijët, pavarësinë dhe aftësitë e botës reale.</p>
      

</div>

<div className='square-box'>
  <h1>1. Cfare eshte Montessori?</h1>

<p>Montessori është një sistem arsimor i përqendruar te fëmija. Ai përqendrohet në të nxënit e pavarur, aktivitete praktike dhe respekt për ritmin dhe interesat unike të secilit fëmijë.</p> 
</div>
<div className='square-box'>
  <h1>2. Parimet kryesore</h1>
  <p>Mësim i udhëhequr nga fëmijët: Fëmijët zgjedhin aktivitete që i interesojnë.

Mjedis i përgatitur: Klasat janë të dizajnuara për të inkurajuar eksplorimin dhe pavarësinë.

Grupe me mosha të përziera: Fëmijët mësojnë nga bashkëmoshatarë të moshave të ndryshme.

Respekt për fëmijën: Mësuesit vëzhgojnë dhe udhëzojnë në vend që të drejtojnë.</p>
</div>
<div className='square-box'>
<h1>3. Metodat e të mësuarit</h1>
<p>Edukimi Montessori përdor materiale praktike për të mësuar koncepte në:

Aftësi praktike jetësore

Zhvillim shqisor

Matematikë

Gjuhë dhe shkrim-lexim

Studime kulturore (shkencë, gjeografi, art)</p>
</div>
<div className='square-box'>
  <h1>4. Përfitimet e Montessorit</h1>
  <p>Zhvillon vetëbesimin

Inkurajon pavarësinë

Përmirëson përqendrimin

Ndërton aftësi për zgjidhjen e problemeve

Nxit dashurinë për të mësuar</p>

</div>

<div className='square-box'>
  <h1>5. Roli i mësuesit</h1>
    <p>Mësuesi vepron si udhërrëfyes, jo si pedagog. Ata vëzhgojnë, përgatisin mjedisin dhe mbështesin rrugën e të nxënit të secilit fëmijë.</p>
</div>
<div className='square-box' >
  <h1>Përmbledhje e Trendeve Globale</h1>

<p>Më e zakonshme në fëmijërinë e hershme (mosha 2-6 vjeç).

Përdoret në shkolla private, shkolla publike dhe klasa të përziera.

Metoda shpesh përshtatet me sistemet lokale të arsimit dhe vlerat kulturore.

Parimet kryesore mbeten të njëjta: të nxënit e udhëhequr nga fëmijët, pavarësia dhe materialet praktike.</p>
</div>
<div className='square-box'>
  <h1>Sa gjerësisht përdoret Montessori</h1>
  <p>Shkollat ​​Montessori funksionojnë në më shumë se 150 vende në të gjithë botën,Sipas një regjistrimi global të vitit 2022, ka rreth 15,763 shkolla Montessori në të gjitha këto vende.</p>
</div>
<div  className='square-info'>
  <h1>Na kontaktoni!</h1>

  <p>

Na vjen mirë të dëgjojmë nga ju!
Nëse keni pyetje rreth programit tonë Montessori ose dëshironi të na vizitoni, ju lutemi na kontaktoni përmes informacioneve më poshtë.

Adresa:
Rruga Montessori, Qyteti, Shqipëri

Telefoni:
+355 00 000 000

Email:
info@shkollamontessori.al

Orari:
E hënë – E premte: 08:00 – 16:00</p>
</div>
</div>

</div>
    

  )
}

export default Header;
