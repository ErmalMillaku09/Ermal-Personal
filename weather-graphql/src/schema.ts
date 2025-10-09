import { gql } from 'apollo-server';
import { makeExecutableSchema } from '@graphql-tools/schema';

const typeDefs = gql`
  type Coordinates {
    lon: Float
    lat: Float
  }

  type Weather {
    id: Int!
    main: String
    description: String
    icon: String
  }

  type WeatherTemp {
    temp: Float
    feelsLike: Float
  }

  type WeatherResponse {
    id: String!
    name: String
    base: String
    coord: Coordinates
    main: WeatherTemp
    weather: [Weather]!
  }

  type Query {
    weatherByCity(city: String!): WeatherResponse
    weatherByCoords(lat: Float!, lon: Float!): WeatherResponse
  }
`;

const resolvers = {
  Query: {
    weatherByCity: (
      _: unknown,
      { city }: { city: string },
      { dataSources }: any
    ) => dataSources.weatherAPI.withCity(city),

    weatherByCoords: (
      _: unknown,
      { lat, lon }: { lat: number; lon: number },
      { dataSources }: any
    ) => dataSources.weatherAPI.withCoords(lat, lon),
  },
};

export const schema = makeExecutableSchema({
  typeDefs,
  resolvers,
});
