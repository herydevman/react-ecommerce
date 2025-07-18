export const CountryCityService = {
    getAllCountries: async ()=>{
        const response = await fetch("/country-city/countries.json")
        const country = await response.json()
        return country
    }
}