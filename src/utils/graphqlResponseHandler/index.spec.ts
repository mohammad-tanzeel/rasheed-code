import graphqlResponseHandler from './index';

describe('graphqlResponseHandler', () => {
  it('should extract and clean the first property from GraphQL response', () => {
    const graphqlResponse = {
      getUserData: {
        id: '123',
        name: 'John Doe',
        email: 'john@example.com',
        __typename: 'User',
      },
    };

    const result = graphqlResponseHandler(graphqlResponse);

    expect(result).toEqual({
      id: '123',
      name: 'John Doe',
      email: 'john@example.com',
    });
    expect(result).not.toHaveProperty('__typename');
  });

  it('should handle response with multiple properties and return the first one', () => {
    const graphqlResponse = {
      firstQuery: {
        data: 'first',
        __typename: 'FirstType',
      },
      secondQuery: {
        data: 'second',
        __typename: 'SecondType',
      },
    };

    const result = graphqlResponseHandler(graphqlResponse);

    expect(result).toEqual({
      data: 'first',
    });
    expect(result).not.toHaveProperty('__typename');
  });

  it('should handle response without __typename property', () => {
    const graphqlResponse = {
      getData: {
        id: '456',
        value: 'test value',
      },
    };

    const result = graphqlResponseHandler(graphqlResponse);

    expect(result).toEqual({
      id: '456',
      value: 'test value',
    });
  });

  it('should return null for empty object', () => {
    const graphqlResponse = {};

    const result = graphqlResponseHandler(graphqlResponse);

    expect(result).toBeNull();
  });

  it('should return null for null input', () => {
    const graphqlResponse = null;

    const result = graphqlResponseHandler(graphqlResponse);

    expect(result).toBeNull();
  });

  it('should return null for undefined input', () => {
    const graphqlResponse = undefined;

    const result = graphqlResponseHandler(graphqlResponse);

    expect(result).toBeNull();
  });

  it('should handle response with nested objects', () => {
    const graphqlResponse = {
      getComplexData: {
        user: {
          id: '789',
          profile: {
            name: 'Jane Doe',
            settings: {
              theme: 'dark',
            },
          },
        },
        metadata: {
          timestamp: '2023-06-15',
        },
        __typename: 'ComplexData',
      },
    };

    const result = graphqlResponseHandler(graphqlResponse);

    expect(result).toEqual({
      user: {
        id: '789',
        profile: {
          name: 'Jane Doe',
          settings: {
            theme: 'dark',
          },
        },
      },
      metadata: {
        timestamp: '2023-06-15',
      },
    });
    expect(result).not.toHaveProperty('__typename');
  });

  it('should handle response with arrays', () => {
    const graphqlResponse = {
      getUsers: {
        users: [
          { id: '1', name: 'User 1' },
          { id: '2', name: 'User 2' },
        ],
        total: 2,
        __typename: 'UserList',
      },
    };

    const result = graphqlResponseHandler(graphqlResponse);

    expect(result).toEqual({
      users: [
        { id: '1', name: 'User 1' },
        { id: '2', name: 'User 2' },
      ],
      total: 2,
    });
    expect(result).not.toHaveProperty('__typename');
  });

  it('should handle response with primitive values', () => {
    const graphqlResponse = {
      getCount: {
        value: 42,
        __typename: 'Count',
      },
    };

    const result = graphqlResponseHandler(graphqlResponse);

    expect(result).toEqual({
      value: 42,
    });
    expect(result).not.toHaveProperty('__typename');
  });

  it('should handle response with boolean values', () => {
    const graphqlResponse = {
      getStatus: {
        isActive: true,
        isVerified: false,
        __typename: 'Status',
      },
    };

    const result = graphqlResponseHandler(graphqlResponse);

    expect(result).toEqual({
      isActive: true,
      isVerified: false,
    });
    expect(result).not.toHaveProperty('__typename');
  });

  it('should handle response where first property is null', () => {
    const graphqlResponse = {
      getData: null,
    };

    const result = graphqlResponseHandler(graphqlResponse);

    expect(result).toBeNull();
  });

  it('should handle response where first property is undefined', () => {
    const graphqlResponse = {
      getData: undefined,
    };

    const result = graphqlResponseHandler(graphqlResponse);

    expect(result).toBeNull();
  });

  it('should handle response with string values', () => {
    const graphqlResponse = {
      getMessage: {
        text: 'Hello World',
        type: 'info',
        __typename: 'Message',
      },
    };

    const result = graphqlResponseHandler(graphqlResponse);

    expect(result).toEqual({
      text: 'Hello World',
      type: 'info',
    });
    expect(result).not.toHaveProperty('__typename');
  });

  it('should handle malformed input that causes exception', () => {
    // Create an object that will throw when Object.keys is called
    const malformedInput = Object.create(null);
    Object.defineProperty(malformedInput, 'toString', {
      get() {
        throw new Error('Malformed object');
      },
    });

    const result = graphqlResponseHandler(malformedInput);

    expect(result).toBeNull();
  });

  it('should handle circular reference objects', () => {
    const circularObj: any = {
      getData: {
        id: '123',
        __typename: 'Data',
      },
    };
    circularObj.getData.self = circularObj.getData;

    const result = graphqlResponseHandler(circularObj);

    expect(result.id).toBe('123');
    expect(result).not.toHaveProperty('__typename');
    expect(result.self).toBe(result); // Circular reference preserved
  });
});
