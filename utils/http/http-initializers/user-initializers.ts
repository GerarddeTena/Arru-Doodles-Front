import {
  FetchBuilderByIdProps,
  ResponseGetUserByIdProps,
  ResponseGetUsersProps,
  ResponsePostUserProps,
  ResponseUserLoginProps,
  UpdateUsersResponseProps,
} from '@interfaces/http-interfaces';
import {
  AsyncFunctionWithMultipleArgs,
  HttpManager,
  LogInProps,
  UserProps,
} from '@interfaces/interfaces';
import {
  DeleteOptions,
  FetchBuilderProps,
  FetchByIdBuilderProps,
  GetOptions,
  handleResponse,
  OptionsBuilder,
  UrlBuilder,
} from '@utils/http/http-initializers/initializers';

/*  BUILDERS:  */

// Options:
export const PostOptionsUsers: OptionsBuilder<UserProps, RequestInit> = (data) => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});

export const PutOptionsUsers: OptionsBuilder<Partial<UserProps>, RequestInit> = (data) => ({
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});

// Fetches:

export const FetchUsersBuilder: FetchBuilderProps<RequestInit, Response> = async (options) => {
  return await fetch(UrlBuilder('Users'), options);
};

export const FetchAuthBuilder: FetchBuilderProps<RequestInit, Response> = async (options) => {
  return await fetch(UrlBuilder('Auth/login'), options);
};

export const FetchUsersBuilderById: FetchBuilderByIdProps = async (id, options) => {
  return await fetch(UrlBuilder(`Users/${id}`), options);
};

/* RESPONSE MANAGING METHODS: */

// GET by ID:
export const ResponseUserByIdManager: ResponseGetUserByIdProps = async (userId) => {
  const res = await FetchUsersBuilderById(userId, GetOptions());
  return handleResponse<UserProps>(res, 'GET');
};

// GET all:
export const ResponseGetUsersManager: ResponseGetUsersProps = async (options) => {
  const res = await FetchUsersBuilder(options);
  return handleResponse<UserProps[]>(res, 'GET');
};

// POST Register & Login:
export const ResponsePostUsersManager: ResponsePostUserProps = async (userData) => {
  const res = await FetchUsersBuilder(PostOptionsUsers(userData));
  return handleResponse<UserProps>(res, 'POST');
};

export const ResponseLogInUsersManager: ResponseUserLoginProps = async (userData) => {
  const res = await FetchAuthBuilder(PostOptionsUsers(userData));
  return handleResponse<LogInProps>(res, 'POST');
};

// PUT:
export const ResponsePutUsersManager: UpdateUsersResponseProps = async (userId, userData) => {
  const res = await FetchUsersBuilderById(userId, PutOptionsUsers(userData));
  return handleResponse<UserProps>(res, 'PUT');
};

// DELETE:
export const ResponseDeleteUserManager: HttpManager<string | number, Response> = async (userId) => {
  const res = await FetchUsersBuilderById(userId, DeleteOptions());
  return handleResponse<Response>(res, 'DELETE');
};
