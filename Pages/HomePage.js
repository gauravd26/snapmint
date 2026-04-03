export class HomePage {

constructor(page) {
    this.page = page;

    this.searchInput = page.locator('input[type="text"]');
    this.SearchButton = page.locator('//img[@alt="search"][1]');

}
  async Search(searchTerm) {
        await this.searchInput.fill(searchTerm);
    
    }
   
    
}