# SFOORTI Freight Turnaround — Portfolio Dashboard

[Open the live dashboard](https://amanjha7783.github.io/SFOORTI-Freight-Turnaround-Demo/)

The default page displays **real public Indian Railways statistics**: 15 published annual broad-gauge wagon turnaround observations, including eight consecutive years 2017-18 to 2024-25, plus selected 2023-24/2024-25 national utilisation measures. All values are sourced to the official Year Books and published units. These are annual averages, not individual rake turnaround times.

The [separate synthetic ML simulation](https://amanjha7783.github.io/SFOORTI-Freight-Turnaround-Demo/synthetic.html) retains the 40 invented demo records and an illustrative local regression tree. No operational CRIS records, original trained artifacts, or confidential history are included; no operational model accuracy is claimed.

## Data sources
- [IR-2024-25 official Indian Railways Year Book](https://rb.indianrailways.gov.in/public/cms/pdf/reports/Indian_Railways_Annual_Statistical_Statements%2C_2024-25_%28Bilingual%29/Indian_Railways_Year_Book%2C_2024-25_%28English%29/2026/06/1782386987161INDIAN_RAILWAYS_YEAR_BOOK%2C_2024-25_ENGLISH.pdf#page=54)
- [IR-2022-23 official Indian Railways Year Book](https://nfr.indianrailways.gov.in/railwayboard/uploads/directorate/stat_econ/2024/Year%20Book%202022-23%20English.pdf#page=50)
- [IR-2019-20 official Indian Railways Year Book](https://nfr.indianrailways.gov.in/railwayboard/uploads/directorate/stat_econ/Annual-Reports-2019-2020/Year-Book-2019-20-English_Final_Web.pdf#page=51)
- [IR-2024-25-UTIL official Indian Railways Year Book](https://rb.indianrailways.gov.in/public/cms/pdf/reports/Indian_Railways_Annual_Statistical_Statements%2C_2024-25_%28Bilingual%29/Indian_Railways_Year_Book%2C_2024-25_%28English%29/2026/06/1782386987161INDIAN_RAILWAYS_YEAR_BOOK%2C_2024-25_ENGLISH.pdf#page=7)

The historical series has gaps; missing years are not interpolated. Latest annual change is computed against the preceding fiscal year. The real-data page downloads the same public data CSV included in this repository.

## Run and test
Open `index.html` locally or use a static server. Run `node test.js` and `node test-real.js`. GitHub Pages deploys the root of `main`.

This is an independent portfolio demonstration, not an official CRIS or Indian Railways application.
