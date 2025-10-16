import { gql } from "@apollo/client";

export const GET_WEATHER_FOR_CITY = gql`
  query GetWeatherByCity($city: String!) {
    weatherByCity(city: $city) {
      name
      country
      main {
        temp
      }
      weather {
        description
        icon
      }
    }
  }
`;