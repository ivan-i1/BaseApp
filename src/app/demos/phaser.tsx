import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/Button';
import { GameScreen, Hud } from '@/components/GameScreen';
import { useTheme } from '@/core/theme/useTheme';
import { haptics } from '@/engines/haptics/haptics';
import { PhaserView, type GameEvent, type PhaserViewHandle } from '@/engines/phaser';
import { useMenu, useTopMenu } from '@/menu';
import { makePauseMenu, OptionsMenu } from '@/menu/commonMenus';

export default function PhaserDemo() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const game = useRef<PhaserViewHandle>(null);
  const [bounces, setBounces] = useState(0);
  const menuOpen = useTopMenu() !== undefined;
  const open = useMenu((s) => s.open);

  // The menu system drives the game: any open menu pauses the scene.
  useEffect(() => game.current?.send({ type: menuOpen ? 'pause' : 'resume' }), [menuOpen]);

  const menus = useMemo(
    () => ({
      pause: makePauseMenu(() => {
        setBounces(0);
        game.current?.send({ type: 'restart' });
      }),
      options: OptionsMenu,
    }),
    []
  );

  const onEvent = (e: GameEvent) => {
    if (e.type === 'bounce') {
      setBounces(e.count);
      haptics.impact('light');
    }
  };

  return (
    <GameScreen
      menus={menus}
      hud={
        <Hud
          title={t('phaser.bounces', { count: bounces })}
          hint={t('phaser.hint')}
          action={<Button variant="secondary" label="II" accessibilityLabel={t('menu.paused')} onPress={() => open('pause')} />}
        />
      }>
      <PhaserView ref={game} onEvent={onEvent} background={colors.background} />
    </GameScreen>
  );
}
