import { call, put, takeEvery } from 'redux-saga/effects';
import { authLogin, authRegister } from '../api/auth';
import {
  USER_LOGIN,
  USER_LOGIN_COMPLETED,
  USER_LOGIN_ERROR,
  USER_LOGIN_REQUEST,
  USER_REGISTER,
  USER_REGISTER_COMPLETED,
  USER_REGISTER_ERROR,
  USER_REGISTER_REQUEST,
} from '../actions';

interface AuthAction {
  type: string;
  payload: {
    username: string;
    password: string;
  };
}

export function* userLoginAsync(action: AuthAction): Generator {
  yield put({ type: USER_LOGIN_REQUEST });
  try {
    const response: any = yield call(authLogin, action.payload);
    yield put({ type: USER_LOGIN_COMPLETED, payload: response });
  } catch (error: any) {
    yield put({ type: USER_LOGIN_ERROR, payload: error.message });
  }
}

export function* userRegisterAsync(action: AuthAction): Generator {
  yield put({ type: USER_REGISTER_REQUEST });
  try {
    const response: any = yield call(authRegister, action.payload);
    yield put({ type: USER_REGISTER_COMPLETED, payload: response });
  } catch (error: any) {
    yield put({ type: USER_REGISTER_ERROR, payload: error.message });
  }
}

export function* userLogin(): Generator {
  yield takeEvery(USER_LOGIN, userLoginAsync);
}

export function* userRegister(): Generator {
  yield takeEvery(USER_REGISTER, userRegisterAsync);
}