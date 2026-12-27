; SPDX-License-Identifier: AGPL-3.0-or-later
; By Faith, Not by Sight for Windows: installs for this user only (no administrator rights needed).
Unicode true
!include "MUI2.nsh"
Name "By Faith, Not by Sight"
OutFile "${OUT}"
InstallDir "$LOCALAPPDATA\Programs\By Faith, Not by Sight"
RequestExecutionLevel user
SetCompressor /SOLID lzma
!define UKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\ByFaithNotBySight"
!define MUI_ICON "${SRC}/resources/app/icon.ico"
!insertmacro MUI_PAGE_LICENSE "${SRC}/LICENSE.txt"
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN "$INSTDIR\ByFaithNotBySight.exe"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
Section
  SetOutPath "$INSTDIR"
  File /r "${SRC}/*"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortcut "$SMPROGRAMS\By Faith, Not by Sight.lnk" "$INSTDIR\ByFaithNotBySight.exe" "" "$INSTDIR\resources\app\icon.ico"
  CreateShortcut "$DESKTOP\By Faith, Not by Sight.lnk" "$INSTDIR\ByFaithNotBySight.exe" "" "$INSTDIR\resources\app\icon.ico"
  WriteRegStr HKCU "${UKEY}" "DisplayName" "By Faith, Not by Sight"
  WriteRegStr HKCU "${UKEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UKEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
SectionEnd
Section "Uninstall"
  Delete "$SMPROGRAMS\By Faith, Not by Sight.lnk"
  Delete "$DESKTOP\By Faith, Not by Sight.lnk"
  RMDir /r "$LOCALAPPDATA\Programs\By Faith, Not by Sight"
  DeleteRegKey HKCU "${UKEY}"
SectionEnd
