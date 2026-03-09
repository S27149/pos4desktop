export type PosAppTypeEnum =
  | 'WINDOWS_SAAS'
  | 'ANDROID_AD'
  | 'ANDROID_TV'
  | 'ANDROID_QUEUE'
  | 'ANDROID_KDS';

export class PosAppTypeEnumUtil {
  public static toCode(value: PosAppTypeEnum): number {
    switch (value) {
      case 'WINDOWS_SAAS':
        return 1;
      case 'ANDROID_AD':
        return 2;
      case 'ANDROID_TV':
        return 3;
      case 'ANDROID_QUEUE':
        return 4;
      case 'ANDROID_KDS':
        return 5;
    }
  }

  public static fromCode(code: number): PosAppTypeEnum | undefined {
    switch (code) {
      case 1:
        return 'WINDOWS_SAAS';
      case 2:
        return 'ANDROID_AD';
      case 3:
        return 'ANDROID_TV';
      case 4:
        return 'ANDROID_QUEUE';
      case 5:
        return 'ANDROID_KDS';
    }
  }

  public static valueEnum = {
    WINDOWS_SAAS: 'windows电脑',
    ANDROID_AD: '超级菜单',
    ANDROID_TV: '排队叫号大屏',
    ANDROID_QUEUE: '排队叫号app',
    ANDROID_KDS: 'kds',
  };

  public static options = [
    { label: 'windows电脑', value: 'WINDOWS_SAAS' },
    { label: '超级菜单', value: 'ANDROID_AD' },
    { label: '排队叫号大屏', value: 'ANDROID_TV' },
    { label: '排队叫号app', value: 'ANDROID_QUEUE' },
    { label: 'kds', value: 'ANDROID_KDS' },
  ];
}
