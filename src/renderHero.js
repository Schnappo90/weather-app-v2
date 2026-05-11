export const renderHero = () => {
  return `
    <section class="hero">
      <div class="hero-content">
        <h2>How's the sky looking today?</h2>

        <form class="search-form" action="#">
          <label class="visually-hidden" for="city-search">
            Search city
          </label>

          <div class="input-group">
            <input id="city-search" class="search-form__input" type="text"
              placeholder="Search for a place..." />
            <button type="submit">Search</button>
          </div>
        </form>
      </div>
    </section>
  `;
};