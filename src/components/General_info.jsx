function GeneralInfo() {
  return (
    <div>
      <div className="general-info">
        <h3>General Information</h3>
        <form>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" required />

          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />

          <label htmlFor="phone">Phone:</label>
          <input type="tel" id="phone" name="phone" required />
        </form>
      </div>
    </div>
  );
}

export default GeneralInfo;
