import Cookies from 'react-cookies';

//写一个的工具类,包含setter、getter

export class UUIDUtils {
  private static UUID = 'uuid';
  // 配合广告的设备符号
  private static UUID_FOR_AD = 'uuid_for_ad';
  private static SID = 'sid';
  /** 获取 UUID */
  static getUUIDForAd(): string {
    return this.get(this.UUID_FOR_AD, '-1');
  }

  /** 设置 UUID */
  static setUUIDForAd(uuid: string): void {
    this.set(this.UUID_FOR_AD, uuid);
  }
  /** 获取 UUID */
  static getUUID(): string {
    return this.get(this.UUID, '-1');
  }

  /** 设置 UUID */
  static setUUID(uuid: string): void {
    this.set(this.UUID, uuid);
  }

  /** 清除 UUID */
  static removeUUID(): void {
    this.remove(this.UUID);
  }

  static getSid(): string {
    return this.get(this.SID);
  }

  static setSid(sid: string): void {
    this.set(this.SID, sid);
  }

  static removeSid(): void {
    this.remove(this.SID);
  }

  private static get(key: string, defaultValue: string = ''): string {
    return Cookies.load(key) || defaultValue;
  }

  private static set(key: string, value: string): void {
    Cookies.save(key, value, {
      path: '/',
      expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    });
  }

  private static remove(key: string): void {
    Cookies.remove(key, { path: '/' });
  }
}
