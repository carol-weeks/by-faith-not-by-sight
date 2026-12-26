{ pkgs ? import <nixpkgs> { } }:

pkgs.python3Packages.buildPythonApplication {
  pname = "by-faith-not-by-sight";
  version = "2.1.1";
  format = "other";
  src = ./.;

  nativeBuildInputs = [
    (pkgs.wrapGAppsHook3 or pkgs.wrapGAppsHook)
    pkgs.gobject-introspection
  ];
  buildInputs = [
    pkgs.gtk3 pkgs.at-spi2-core pkgs.gsettings-desktop-schemas
    pkgs.gst_all_1.gstreamer pkgs.gst_all_1.gst-plugins-base pkgs.gst_all_1.gst-plugins-good
  ];
  propagatedBuildInputs = [ pkgs.python3Packages.pygobject3 pkgs.python3Packages.pycairo ];

  dontWrapGApps = true;
  installPhase = ''
    for f in app_voices bf_story bf_rules bf_sound bf_art; do install -Dm644 $f.py $out/share/by-faith-not-by-sight/$f.py; done
    install -Dm755 by_faith.py $out/bin/by-faith-not-by-sight
    install -Dm644 by-faith-not-by-sight.desktop $out/share/applications/by-faith-not-by-sight.desktop
  '';
  preFixup = ''
    # the modules stay out of site-packages, so this app never clashes with the others in one profile
    makeWrapperArgs+=(--prefix PYTHONPATH : "$out/share/by-faith-not-by-sight" "''${gappsWrapperArgs[@]}" --prefix PATH : ${pkgs.lib.makeBinPath [ pkgs.espeak-ng pkgs.procps ]})
  '';

  meta = {
    description = "Accessible 1800s frontier role-playing game of faith and love, for blind and sighted players";
    license = pkgs.lib.licenses.agpl3Plus;
    mainProgram = "by-faith-not-by-sight";
  };
}
